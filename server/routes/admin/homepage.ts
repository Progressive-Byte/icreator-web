import type { RequestHandler } from "express";
import { z } from "zod";
import { homepageLimits, normalizeHomepageContent } from "../../../lib/content/homepage";
import { Homepage } from "../../models/Homepage";
import { HttpError, sendSuccess } from "../../utils/http";
import type { HomepageRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "Every image needs a URL")
  .max(homepageLimits.mediaUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

const optionalImageUrl = z
  .string()
  .trim()
  .max(homepageLimits.mediaUrl)
  .refine(
    (value) => value === "" || /^(https?:\/\/|\/)/i.test(value),
    "Image URLs must start with https:// or /",
  );

const crop = z
  .object({
    m00: z.number().gt(0).max(1),
    m11: z.number().gt(0).max(1),
    m02: z.number().min(0).lt(1),
    m12: z.number().min(0).lt(1),
  })
  .optional();

const media = z.object({ src: imageUrl, alt: line(homepageLimits.alt), crop });
const optionalMedia = z.object({ src: optionalImageUrl, alt: line(homepageLimits.alt), crop });

const buttonHref = z
  .string()
  .trim()
  .min(1, "Button link is required")
  .max(homepageLimits.buttonHref)
  .refine(
    (value) => /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(value),
    "Links must start with https://, /, #, mailto: or tel:",
  );

const videoUrl = z
  .string()
  .trim()
  .min(1, "Video link is required")
  .max(homepageLimits.videoUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Video links must start with https:// or /");

const contentSchema = z.object({
  hero: z.object({
    eyebrow: required(homepageLimits.heroEyebrow, "Eyebrow"),
    heading: required(homepageLimits.heading, "Heading"),
    accent: line(homepageLimits.accent),
    paragraph: required(homepageLimits.paragraph, "Paragraph"),
    buttonLabel: required(homepageLimits.buttonLabel, "Button label"),
    buttonHref,
    gallery: z.object({
      rowOne: z.array(media).max(homepageLimits.marqueePerRow),
      rowTwo: z.array(media).max(homepageLimits.marqueePerRow),
    }),
  }),
  video: z.object({
    eyebrow: required(homepageLimits.videoEyebrow, "Subheading"),
    heading: required(homepageLimits.heading, "Heading"),
    accent: line(homepageLimits.accent),
    videoUrl,
    cover: media,
    paragraph: line(homepageLimits.paragraph),
  }),
  reviews: z.object({
    items: z
      .array(
        z.object({
          quote: required(homepageLimits.reviewQuote, "Review text"),
          rating: z.number().int().min(1).max(5),
          name: required(homepageLimits.reviewName, "Client name"),
          role: required(homepageLimits.reviewRole, "Designation"),
          image: optionalMedia.optional(),
        }),
      )
      .max(homepageLimits.reviews),
  }),
});

function validationError(error: z.ZodError) {
  const message = error.issues
    .map((issue) => {
      const path = issue.path.join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join("; ");
  return new HttpError(422, message, "VALIDATION_ERROR");
}

function toHomepageRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): HomepageRecord {
  return {
    content: normalizeHomepageContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminHomepage: RequestHandler = async (_req, res) => {
  const doc = await Homepage.findOne({ key: "homepage" }).lean();
  sendSuccess(res, toHomepageRecord(doc));
};

export const updateAdminHomepage: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const content = parsed.data;
  const cleanedContent = {
    ...content,
    reviews: {
      items: content.reviews.items.map(({ image, ...review }) =>
        image?.src ? { ...review, image } : review,
      ),
    },
  };

  const doc = await Homepage.findOneAndUpdate(
    { key: "homepage" },
    { $set: { content: cleanedContent } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toHomepageRecord(doc));
};

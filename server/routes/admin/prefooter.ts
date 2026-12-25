import type { RequestHandler } from "express";
import { z } from "zod";
import {
  normalizePrefooterContent,
  prefooterLimits,
} from "../../../lib/content/prefooter-content";
import { PrefooterPage } from "../../models/PrefooterPage";
import { cropSchema } from "../../utils/crop";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";
import type { PrefooterRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "The logo needs a URL")
  .max(prefooterLimits.mediaUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const href = required(prefooterLimits.href, "Link").refine(
  (value) => /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(value),
  "Links must start with https://, /, #, mailto: or tel:",
);

const links = z
  .array(z.object({ label: required(prefooterLimits.linkLabel, "Link text"), href }))
  .max(prefooterLimits.links);

const phone = z
  .string()
  .trim()
  .max(prefooterLimits.contact)
  .regex(/^\+?[\d\s()-]{5,}$/, "Use digits, with the country code first");

/** Exported for tests: the body the PATCH route accepts. */
export const contentSchema = z.object({
  logo: z.object({ src: imageUrl, alt: line(prefooterLimits.alt), crop: cropSchema }),
  opacity: z.number().min(0, "Opacity must be between 0 and 1").max(1, "Opacity must be between 0 and 1"),
  wordmark: z.object({
    src: siteImage(prefooterLimits.mediaUrl).min(1, "The wide logo needs an image"),
    alt: line(prefooterLimits.alt),
  }),
  footer: z.object({
    heading: required(prefooterLimits.heading, "Heading"),
    accent: line(prefooterLimits.heading),
    paragraph: line(prefooterLimits.paragraph),
    buttonLabel: required(prefooterLimits.buttonLabel, "Button text"),
    buttonHref: href,
    email: z.union([z.literal(""), z.string().trim().max(prefooterLimits.contact).pipe(z.email())]),
    phones: z.array(phone).max(prefooterLimits.phones),
    whatsapp: z.union([z.literal(""), phone]),
    wechatId: line(prefooterLimits.contact),
    offices: z
      .array(
        z.object({
          city: required(prefooterLimits.city, "City"),
          address: required(prefooterLimits.address, "Address"),
        }),
      )
      .max(prefooterLimits.offices),
    companyLinks: links,
    socialLinks: links,
    copyright: required(prefooterLimits.copyright, "Copyright line"),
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

function toPrefooterRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): PrefooterRecord {
  return {
    content: normalizePrefooterContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminPrefooter: RequestHandler = async (_req, res) => {
  const doc = await PrefooterPage.findOne({ key: "prefooter" }).lean();
  sendSuccess(res, toPrefooterRecord(doc));
};

export const updateAdminPrefooter: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const doc = await PrefooterPage.findOneAndUpdate(
    { key: "prefooter" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toPrefooterRecord(doc));
};

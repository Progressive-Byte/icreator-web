import type { RequestHandler } from "express";
import { z } from "zod";
import { aboutLimits, normalizeAboutContent } from "../../../lib/content/about-content";
import { AboutPage } from "../../models/AboutPage";
import { cropSchema } from "../../utils/crop";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";
import type { AboutRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const optionalMedia = z.object({
  src: siteImage(aboutLimits.mediaUrl),
  alt: line(aboutLimits.alt),
  crop: cropSchema,
});
const media = optionalMedia.refine((value) => value.src !== "", "Add the image");

const percent = z.number().min(0).max(100);
const picture = {
  cardStyle: z.enum(["art", "cover"]),
  image: optionalMedia,
  photo: siteImage(aboutLimits.mediaUrl),
  focus: z.object({ x: percent, y: percent }),
};
/** Only the picture of the chosen design is needed. */
const hasPicture = (value: { cardStyle: string; image: { src: string }; photo: string }) =>
  (value.cardStyle === "cover" ? value.photo : value.image.src) !== "";

const stat = z.object({
  value: required(aboutLimits.statValue, "Stat value"),
  label: required(aboutLimits.statLabel, "Stat label"),
});

const belief = z
  .object({
    title: required(aboutLimits.beliefTitle, "Belief title"),
    description: required(aboutLimits.beliefText, "Belief text"),
    ...picture,
  })
  .refine(hasPicture, "Add the picture of the belief");

const office = z.object({
  city: required(aboutLimits.officeCity, "City"),
  address: required(aboutLimits.officeAddress, "Address"),
  phone: line(aboutLimits.officePhone),
  image: media,
});

const member = z
  .object({
    role: required(aboutLimits.memberRole, "Team role"),
    tag: required(aboutLimits.memberTag, "Team tag"),
    bio: required(aboutLimits.memberBio, "Team bio"),
    ...picture,
    color: z
      .string()
      .trim()
      .min(1, "Team color is required")
      .max(aboutLimits.memberColor)
      .refine(
        (value) => /^#[0-9a-f]{3,8}$/i.test(value),
        "Team color must be a hex value like #1872f8",
      ),
  })
  .refine(hasPicture, "Add the picture of the team member");

/** Exported for tests: the body the PATCH route accepts. */
export const contentSchema = z.object({
  hero: z.object({
    eyebrow: required(aboutLimits.heroEyebrow, "Hero eyebrow"),
    heading: required(aboutLimits.heading, "Hero heading"),
    accent: line(aboutLimits.accent),
    paragraph: required(aboutLimits.heroParagraph, "Hero paragraph"),
    image: media,
  }),
  whoWeAre: z.object({
    eyebrow: required(aboutLimits.eyebrow, "Who we are eyebrow"),
    heading: required(aboutLimits.sectionHeading, "Who we are heading"),
    accent: line(aboutLimits.sectionAccent),
    paragraphs: z
      .array(required(aboutLimits.whoWeAreParagraph, "Paragraph"))
      .min(1, "Add at least one paragraph")
      .max(aboutLimits.paragraphs),
    image: media,
    stats: z.array(stat).max(aboutLimits.stats),
  }),
  beliefs: z.object({
    eyebrow: required(aboutLimits.eyebrow, "Beliefs small label"),
    heading: required(aboutLimits.sectionHeading, "Beliefs heading"),
    accent: line(aboutLimits.sectionAccent),
    items: z.array(belief).max(aboutLimits.beliefs),
  }),
  serviceAreas: z.object({
    eyebrow: required(aboutLimits.eyebrow, "Services small label"),
    heading: required(aboutLimits.sectionHeading, "Services heading"),
    accent: line(aboutLimits.sectionAccent),
    copy: line(aboutLimits.teamCopy),
  }),
  team: z.object({
    eyebrow: required(aboutLimits.eyebrow, "Team eyebrow"),
    heading: required(aboutLimits.sectionHeading, "Team heading"),
    accent: line(aboutLimits.sectionAccent),
    copy: required(aboutLimits.teamCopy, "Team copy"),
    members: z.array(member).max(aboutLimits.teamMembers),
  }),
  offices: z.object({
    eyebrow: required(aboutLimits.eyebrow, "Offices small label"),
    heading: required(aboutLimits.sectionHeading, "Offices heading"),
    accent: line(aboutLimits.sectionAccent),
    copy: line(aboutLimits.teamCopy),
    items: z.array(office).max(aboutLimits.offices),
  }),
  partners: z.object({
    heading: required(aboutLimits.sectionHeading, "Partners heading"),
    accent: line(aboutLimits.sectionAccent),
    buttonLabel: required(aboutLimits.buttonLabel, "Button text"),
    buttonHref: z
      .string()
      .trim()
      .max(aboutLimits.buttonHref)
      .regex(/^(https?:\/\/|\/|#|mailto:|tel:)/i, "The button needs a page or a full web address"),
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

function toAboutRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): AboutRecord {
  return {
    content: normalizeAboutContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminAbout: RequestHandler = async (_req, res) => {
  const doc = await AboutPage.findOne({ key: "about" }).lean();
  sendSuccess(res, toAboutRecord(doc));
};

export const updateAdminAbout: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const doc = await AboutPage.findOneAndUpdate(
    { key: "about" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toAboutRecord(doc));
};

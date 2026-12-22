import type { RequestHandler } from "express";
import { z } from "zod";
import { aboutLimits, normalizeAboutContent } from "../../../lib/content/about-content";
import { AboutPage } from "../../models/AboutPage";
import { HttpError, sendSuccess } from "../../utils/http";
import type { AboutRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "Every image needs a URL")
  .max(aboutLimits.mediaUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

const crop = z
  .object({
    m00: z.number().gt(0).max(1),
    m11: z.number().gt(0).max(1),
    m02: z.number().min(0).lt(1),
    m12: z.number().min(0).lt(1),
  })
  .optional();

const media = z.object({ src: imageUrl, alt: line(aboutLimits.alt), crop });

const stat = z.object({
  value: required(aboutLimits.statValue, "Stat value"),
  label: required(aboutLimits.statLabel, "Stat label"),
});

const member = z.object({
  role: required(aboutLimits.memberRole, "Team role"),
  tag: required(aboutLimits.memberTag, "Team tag"),
  bio: required(aboutLimits.memberBio, "Team bio"),
  image: media,
  color: z
    .string()
    .trim()
    .min(1, "Team color is required")
    .max(aboutLimits.memberColor)
    .refine((value) => /^#[0-9a-f]{3,8}$/i.test(value), "Team color must be a hex value like #1872f8"),
});

const contentSchema = z.object({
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
  team: z.object({
    eyebrow: required(aboutLimits.eyebrow, "Team eyebrow"),
    heading: required(aboutLimits.sectionHeading, "Team heading"),
    accent: line(aboutLimits.sectionAccent),
    copy: required(aboutLimits.teamCopy, "Team copy"),
    members: z.array(member).max(aboutLimits.teamMembers),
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

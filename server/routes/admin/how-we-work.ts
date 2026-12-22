import type { RequestHandler } from "express";
import { z } from "zod";
import {
  howWeWorkLimits,
  normalizeHowWeWorkContent,
} from "../../../lib/content/how-we-work-content";
import { HowWeWorkPage } from "../../models/HowWeWorkPage";
import { HttpError, sendSuccess } from "../../utils/http";
import type { HowWeWorkRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "Every image needs a URL")
  .max(howWeWorkLimits.mediaUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

const crop = z
  .object({
    m00: z.number().gt(0).max(1),
    m11: z.number().gt(0).max(1),
    m02: z.number().min(0).lt(1),
    m12: z.number().min(0).lt(1),
  })
  .optional();

const media = z.object({ src: imageUrl, alt: line(howWeWorkLimits.alt), crop });

const link = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(howWeWorkLimits.linkHref)
    .refine(
      (value) => /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(value),
      "Links must start with https://, /, #, mailto: or tel:",
    );

const plan = z.object({
  name: required(howWeWorkLimits.planName, "Plan name"),
  price: required(howWeWorkLimits.price, "Price"),
  priceNote: required(howWeWorkLimits.priceNote, "Price note"),
  description: required(howWeWorkLimits.planDescription, "Plan description"),
  includes: z
    .array(required(howWeWorkLimits.planInclude, "Include line"))
    .max(howWeWorkLimits.planIncludes),
  cta: required(howWeWorkLimits.buttonLabel, "Plan CTA label"),
  core: z.boolean().optional(),
  badge: line(howWeWorkLimits.eyebrow).optional(),
});

const side = z.object({
  title: required(howWeWorkLimits.sideTitle, "Side title"),
  caption: required(howWeWorkLimits.sideCaption, "Side caption"),
  image: media,
  tags: z.array(required(howWeWorkLimits.sideTag, "Tag")).max(howWeWorkLimits.sideTags),
});

const stat = z.object({
  value: required(howWeWorkLimits.statValue, "Stat value"),
  label: required(howWeWorkLimits.statLabel, "Stat label"),
});

const step = z.object({
  title: required(howWeWorkLimits.stepTitle, "Step title"),
  description: required(howWeWorkLimits.stepDescription, "Step description"),
});

const point = z.object({
  label: line(howWeWorkLimits.pointLabel).optional(),
  title: required(howWeWorkLimits.pointTitle, "Point title"),
  description: required(howWeWorkLimits.pointDescription, "Point description"),
  image: media.optional(),
});

const faq = z.object({
  question: required(howWeWorkLimits.faqQuestion, "FAQ question"),
  answer: required(howWeWorkLimits.faqAnswer, "FAQ answer"),
});

const contentSchema = z.object({
  hero: z.object({
    heading: required(howWeWorkLimits.heading, "Hero heading"),
    accent: line(howWeWorkLimits.accent),
    copy: required(howWeWorkLimits.heroCopy, "Hero copy"),
    linkLabel: required(howWeWorkLimits.linkLabel, "Hero link label"),
    linkHref: link("Hero link"),
    artLeft: media,
    artRight: media,
  }),
  plans: z.object({
    navLabel: required(howWeWorkLimits.navLabel, "Plans chip label"),
    eyebrow: required(howWeWorkLimits.eyebrow, "Plans eyebrow"),
    heading: required(howWeWorkLimits.sectionHeading, "Plans heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    copy: required(howWeWorkLimits.sectionCopy, "Plans copy"),
    items: z.array(plan).max(howWeWorkLimits.plans),
  }),
  alliance: z.object({
    navLabel: required(howWeWorkLimits.navLabel, "Alliance chip label"),
    eyebrow: required(howWeWorkLimits.eyebrow, "Alliance eyebrow"),
    heading: required(howWeWorkLimits.sectionHeading, "Alliance heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    sides: z.array(side).max(howWeWorkLimits.sides),
    stats: z.array(stat).max(howWeWorkLimits.stats),
  }),
  process: z.object({
    navLabel: required(howWeWorkLimits.navLabel, "Process chip label"),
    eyebrow: required(howWeWorkLimits.eyebrow, "Process eyebrow"),
    heading: required(howWeWorkLimits.sectionHeading, "Process heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    pill: required(howWeWorkLimits.sectionCopy, "Process pill"),
    steps: z.array(step).max(howWeWorkLimits.steps),
  }),
  growCare: z.object({
    navLabel: required(howWeWorkLimits.navLabel, "GROW-CARE chip label"),
    eyebrow: required(howWeWorkLimits.eyebrow, "GROW-CARE eyebrow"),
    heading: required(howWeWorkLimits.sectionHeading, "GROW-CARE heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    stats: z.array(stat).max(howWeWorkLimits.stats),
    image: media,
    steps: z.array(step).max(howWeWorkLimits.steps),
  }),
  response: z.object({
    navLabel: required(howWeWorkLimits.navLabel, "Response chip label"),
    statement: required(howWeWorkLimits.sectionCopy, "Response statement"),
    muted: required(howWeWorkLimits.sectionCopy, "Response muted line"),
    points: z.array(point).max(howWeWorkLimits.points),
  }),
  languages: z.object({
    navLabel: required(howWeWorkLimits.navLabel, "Languages chip label"),
    heading: required(howWeWorkLimits.sectionHeading, "Languages heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    image: media,
    items: z.array(required(howWeWorkLimits.language, "Language")).max(howWeWorkLimits.languages),
    ctaLabel: required(howWeWorkLimits.buttonLabel, "Languages CTA label"),
    ctaHref: link("Languages CTA link"),
  }),
  faq: z.object({
    eyebrow: required(howWeWorkLimits.eyebrow, "FAQ eyebrow"),
    heading: required(howWeWorkLimits.sectionHeading, "FAQ heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    copy: required(howWeWorkLimits.sectionCopy, "FAQ copy"),
    items: z.array(faq).max(howWeWorkLimits.faqs),
  }),
  consult: z.object({
    heading: required(howWeWorkLimits.sectionHeading, "Consult heading"),
    accent: line(howWeWorkLimits.sectionAccent),
    copy: required(howWeWorkLimits.sectionCopy, "Consult copy"),
    service: required(howWeWorkLimits.serviceName, "Consult default service"),
    button: required(howWeWorkLimits.buttonLabel, "Consult button label"),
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

function toRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): HowWeWorkRecord {
  return {
    content: normalizeHowWeWorkContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminHowWeWork: RequestHandler = async (_req, res) => {
  const doc = await HowWeWorkPage.findOne({ key: "how-we-work" }).lean();
  sendSuccess(res, toRecord(doc));
};

export const updateAdminHowWeWork: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const doc = await HowWeWorkPage.findOneAndUpdate(
    { key: "how-we-work" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toRecord(doc));
};

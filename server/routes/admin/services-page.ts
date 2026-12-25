import type { RequestHandler } from "express";
import { z } from "zod";
import {
  normalizeServicesPageContent,
  servicesPageLimits as limits,
} from "../../../lib/content/services-page-content";
import type { ServicesPageRecord } from "../../../types";
import { ServicesPage } from "../../models/ServicesPage";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const art = z.object({ src: siteImage(limits.mediaUrl), alt: line(300) });

/** The label and two heading lines most sections have. */
const heading = {
  eyebrow: required(limits.eyebrow, "Small label"),
  heading: required(limits.heading, "Heading"),
  accent: line(limits.heading),
};

/** Exported for tests: the body the PATCH route accepts. */
export const contentSchema = z.object({
  hero: z.object({
    heading: heading.heading,
    accent: heading.accent,
    paragraph: required(limits.paragraph, "Text"),
    linkLabel: line(limits.linkLabel),
    leftArt: art,
    rightArt: art,
  }),
  situations: z.object({
    ...heading,
    items: z
      .array(
        z.object({
          title: required(limits.cardTitle, "Situation title"),
          description: required(limits.cardText, "Situation text"),
          suggest: z.array(required(limits.suggestion, "Suggestion")).max(limits.suggestions),
        }),
      )
      .max(limits.situations),
  }),
  ways: z.object({
    ...heading,
    paragraph: line(limits.paragraph),
    items: z
      .array(
        z.object({
          title: required(limits.cardTitle, "Card title"),
          description: required(limits.cardText, "Card text"),
          note: line(limits.cardText),
          highlight: z.boolean(),
        }),
      )
      .max(limits.ways),
    linkLabel: line(limits.linkLabel),
    linkHref: line(limits.href).refine(
      (value) => value === "" || /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(value),
      "Links must start with https://, /, #, mailto: or tel:",
    ),
  }),
  quote: z.object({
    lead: required(limits.quote, "Quote"),
    highlight: line(limits.quote),
    name: required(limits.name, "Name"),
    role: line(limits.role),
  }),
  faq: z.object({
    ...heading,
    paragraph: line(limits.paragraph),
    items: z
      .array(
        z.object({
          question: required(limits.question, "Question"),
          answer: required(limits.answer, "Answer"),
        }),
      )
      .max(limits.faqs),
  }),
});

function toRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): ServicesPageRecord {
  return {
    content: normalizeServicesPageContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminServicesPage: RequestHandler = async (_req, res) => {
  const doc = await ServicesPage.findOne({ key: "services-page" }).lean();
  sendSuccess(res, toRecord(doc));
};

export const updateAdminServicesPage: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await ServicesPage.findOneAndUpdate(
    { key: "services-page" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toRecord(doc));
};

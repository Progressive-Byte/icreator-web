import type { RequestHandler } from "express";
import { z } from "zod";
import {
  normalizeContactPageContent,
  contactPageLimits as limits,
} from "../../../lib/content/contact-page-content";
import type { ContactPageRecord } from "../../../types";
import { ContactPage } from "../../models/ContactPage";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const media = z.object({ src: siteImage(limits.mediaUrl), alt: line(300) });
const phone = line(limits.contact).regex(
  /^([+\d][\d\s()-]{4,})?$/,
  "Enter a phone number like +852 5999 1089",
);
const heading = {
  eyebrow: required(limits.eyebrow, "Small label"),
  heading: required(limits.heading, "Heading"),
  accent: line(limits.heading),
};

/** Exported for tests: the body the PATCH route accepts. */
export const contentSchema = z.object({
  hero: z.object({ ...heading, paragraph: line(limits.paragraph) }),
  form: z.object({
    heading: required(limits.heading, "Form heading"),
    topics: z
      .array(required(limits.choice, "Topic"))
      .min(1, "Add at least one topic")
      .max(limits.topics),
    timeframes: z
      .array(required(limits.choice, "Start time"))
      .min(1, "Add at least one start time")
      .max(limits.timeframes),
    buttonLabel: required(limits.buttonLabel, "Button text"),
  }),
  direct: z.object({
    name: required(limits.name, "Name"),
    role: line(limits.role),
    photo: media,
    note: line(limits.paragraph),
    email: z.union([z.literal(""), z.string().trim().email().max(limits.contact)]),
    phones: z
      .array(
        z.object({
          label: required(limits.phoneLabel, "Phone label"),
          number: phone.min(1, "Phone number is required"),
        }),
      )
      .max(limits.phones),
    whatsapp: phone,
    whatsappQr: media,
    wechatId: line(limits.contact),
    wechatQr: media,
    hours: line(limits.hours),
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

function toRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): ContactPageRecord {
  return {
    content: normalizeContactPageContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminContactPage: RequestHandler = async (_req, res) => {
  const doc = await ContactPage.findOne({ key: "contact-page" }).lean();
  sendSuccess(res, toRecord(doc));
};

export const updateAdminContactPage: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await ContactPage.findOneAndUpdate(
    { key: "contact-page" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toRecord(doc));
};

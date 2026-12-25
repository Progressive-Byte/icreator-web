import type { RequestHandler } from "express";
import { z } from "zod";
import { normalizeShowcasesContent, showcasesLimits } from "../../../lib/content/showcases-content";
import { ShowcasesPage } from "../../models/ShowcasesPage";
import { HttpError, sendSuccess } from "../../utils/http";
import type { ShowcasesRecord } from "../../../types";

const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const contentSchema = z.object({
  eyebrow: required(showcasesLimits.eyebrow, "Small label"),
  heading: required(showcasesLimits.heading, "Heading"),
  accent: z.string().trim().max(showcasesLimits.accent),
  paragraph: required(showcasesLimits.paragraph, "Text"),
  stats: z
    .array(
      z.object({
        value: required(showcasesLimits.statValue, "Number"),
        label: required(showcasesLimits.statLabel, "Text of the number"),
      }),
    )
    .max(showcasesLimits.stats),
});

function toShowcasesRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): ShowcasesRecord {
  return {
    content: normalizeShowcasesContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminShowcases: RequestHandler = async (_req, res) => {
  const doc = await ShowcasesPage.findOne({ key: "showcases" }).lean();
  sendSuccess(res, toShowcasesRecord(doc));
};

export const updateAdminShowcases: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await ShowcasesPage.findOneAndUpdate(
    { key: "showcases" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toShowcasesRecord(doc));
};

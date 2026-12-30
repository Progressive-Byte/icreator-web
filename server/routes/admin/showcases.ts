import type { RequestHandler } from "express";
import { z } from "zod";
import { normalizeShowcasesContent, showcasesLimits } from "../../../lib/content/showcases-content";
import { ShowcasesPage } from "../../models/ShowcasesPage";
import { HttpError, sendSuccess } from "../../utils/http";
import type { ShowcasesRecord } from "../../../types";

const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const options = (name: string) =>
  z
    .array(
      z.object({
        id: required(showcasesLimits.filterId, `${name} id`),
        label: required(showcasesLimits.filterLabel, name),
      }),
    )
    .min(1, `Keep at least one ${name.toLowerCase()}`)
    .max(showcasesLimits.filterOptions)
    .refine((list) => new Set(list.map(({ id }) => id)).size === list.length, "Ids must differ");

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
  filters: z.object({
    workCategories: options("Category"),
    sectors: options("Sector"),
    caseTypes: options("Case type"),
  }),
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

import type { RequestHandler } from "express";
import { z } from "zod";
import { Translations } from "../../models/Translations";
import { HttpError, sendSuccess } from "../../utils/http";
import type { TranslationsRecord } from "../../../types";

const translationsSchema = z.object({
  entries: z
    .array(
      z.object({
        source: z.string().trim().min(1).max(3000),
        text: z.string().trim().min(1).max(3000),
      }),
    )
    .max(3000),
});

function toTranslationsRecord(
  doc: { entries?: TranslationsRecord["entries"]; updatedAt?: Date | string } | null,
): TranslationsRecord {
  return {
    entries: (doc?.entries ?? []).map(({ source, text }) => ({ source, text })),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminTranslations: RequestHandler = async (_req, res) => {
  sendSuccess(res, toTranslationsRecord(await Translations.findOne({ key: "zh-hant" }).lean()));
};

export const updateAdminTranslations: RequestHandler = async (req, res) => {
  const parsed = translationsSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await Translations.findOneAndUpdate(
    { key: "zh-hant" },
    { $set: { entries: parsed.data.entries } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toTranslationsRecord(doc));
};

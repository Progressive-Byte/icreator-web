import type { RequestHandler } from "express";
import { z } from "zod";
import { chineseLocales, isChineseLocale, type ChineseLocale } from "../../../lib/i18n/config";
import { messageKey } from "../../../lib/i18n/translate";
import { Translations } from "../../models/Translations";
import { HttpError, sendSuccess } from "../../utils/http";
import type { TranslationEntry, TranslationsRecord } from "../../../types";

const MAX_ENTRIES = 10_000;
const MAX_ATTEMPTS = 5;

const changesSchema = z.object({
  locale: z.enum(chineseLocales).default("zh-hant"),
  changes: z
    .array(
      z.object({
        source: z.string().trim().min(1).max(3000),
        /** Empty takes the entry out, so the Chinese that comes with the site is used again. */
        text: z.string().trim().max(3000),
        review: z.boolean().optional(),
      }),
    )
    .min(1)
    .max(3000),
});

type StoredTranslations = {
  entries?: Array<{ source: string; text: string; review?: boolean | null }>;
  updatedAt?: Date | string;
};

function toTranslationsRecord(doc: StoredTranslations | null): TranslationsRecord {
  return {
    entries: (doc?.entries ?? []).map(({ source, text, review }) => ({
      source,
      text,
      ...(review ? { review: true } : {}),
    })),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

const isDuplicateKey = (error: unknown) =>
  typeof error === "object" && error !== null && "code" in error && error.code === 11000;

const localeOf = (value: unknown): ChineseLocale =>
  typeof value === "string" && isChineseLocale(value) ? value : "zh-hant";

export const getAdminTranslations: RequestHandler = async (req, res) => {
  const locale = localeOf(req.query.locale);
  sendSuccess(res, toTranslationsRecord(await Translations.findOne({ key: locale }).lean()));
};

/** Applies only the given changes, so two people (or tabs) never undo each other's texts. */
export const updateAdminTranslations: RequestHandler = async (req, res) => {
  const parsed = changesSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const locale = parsed.data.locale;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const current = await Translations.findOne({ key: locale }).lean();
    const entries = new Map<string, TranslationEntry>(
      toTranslationsRecord(current).entries.map((entry) => [messageKey(entry.source), entry]),
    );

    for (const { source, text, review } of parsed.data.changes) {
      const key = messageKey(source);
      if (text) entries.set(key, { source, text, ...(review ? { review: true } : {}) });
      else entries.delete(key);
    }

    if (entries.size > MAX_ENTRIES) {
      throw new HttpError(422, "There are too many Chinese texts to save.", "VALIDATION_ERROR");
    }

    const next = { entries: [...entries.values()] };

    if (!current) {
      try {
        const created = await Translations.create({ key: locale, ...next });
        sendSuccess(res, toTranslationsRecord(created.toObject()));
        return;
      } catch (error) {
        if (isDuplicateKey(error)) continue; // Someone else saved the first text just now.
        throw error;
      }
    }

    // Only when nobody saved since it was read; otherwise the changes are applied to that version.
    const saved = await Translations.findOneAndUpdate(
      { key: locale, updatedAt: current.updatedAt },
      { $set: next },
      { returnDocument: "after", runValidators: true },
    ).lean();

    if (saved) {
      sendSuccess(res, toTranslationsRecord(saved));
      return;
    }
  }

  throw new HttpError(409, "Someone else is saving Chinese texts. Please try again.", "CONFLICT");
};

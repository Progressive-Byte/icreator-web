import type { RequestHandler } from "express";
import { isChineseLocale, type ChineseLocale } from "../../lib/i18n/config";
import { Translations } from "../models/Translations";
import { sendSuccess } from "../utils/http";

const localeOf = (value: unknown): ChineseLocale =>
  typeof value === "string" && isChineseLocale(value) ? value : "zh-hant";

/** Texts still waiting to be checked are left out, so the page shows the new English instead. */
export const getTranslations: RequestHandler = async (req, res) => {
  const doc = await Translations.findOne({ key: localeOf(req.query.locale) }).lean();
  sendSuccess(res, (doc?.entries ?? []).filter(({ review }) => !review));
};

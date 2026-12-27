import type { RequestHandler } from "express";
import { Translations } from "../models/Translations";
import { sendSuccess } from "../utils/http";

/** Texts still waiting to be checked are left out, so the page shows the new English instead. */
export const getTranslations: RequestHandler = async (_req, res) => {
  const doc = await Translations.findOne({ key: "zh-hant" }).lean();
  sendSuccess(res, (doc?.entries ?? []).filter(({ review }) => !review));
};

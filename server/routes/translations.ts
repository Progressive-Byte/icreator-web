import type { RequestHandler } from "express";
import { Translations } from "../models/Translations";
import { sendSuccess } from "../utils/http";

export const getTranslations: RequestHandler = async (_req, res) => {
  const doc = await Translations.findOne({ key: "zh-hant" }).lean();
  sendSuccess(res, doc?.entries ?? []);
};

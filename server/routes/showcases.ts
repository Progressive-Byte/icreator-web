import type { RequestHandler } from "express";
import { normalizeShowcasesContent } from "../../lib/content/showcases-content";
import { ShowcasesPage } from "../models/ShowcasesPage";
import { sendSuccess } from "../utils/http";

export const getShowcasesContent: RequestHandler = async (_req, res) => {
  const doc = await ShowcasesPage.findOne({ key: "showcases" }).lean();
  sendSuccess(res, normalizeShowcasesContent(doc?.content));
};

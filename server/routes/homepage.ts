import type { RequestHandler } from "express";
import { normalizeHomepageContent } from "../../lib/content/homepage";
import { Homepage } from "../models/Homepage";
import { sendSuccess } from "../utils/http";

export const getHomepageContent: RequestHandler = async (_req, res) => {
  const doc = await Homepage.findOne({ key: "homepage" }).lean();
  sendSuccess(res, normalizeHomepageContent(doc?.content));
};

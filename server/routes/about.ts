import type { RequestHandler } from "express";
import { normalizeAboutContent } from "../../lib/content/about-content";
import { AboutPage } from "../models/AboutPage";
import { sendSuccess } from "../utils/http";

export const getAboutContent: RequestHandler = async (_req, res) => {
  const doc = await AboutPage.findOne({ key: "about" }).lean();
  sendSuccess(res, normalizeAboutContent(doc?.content));
};

import type { RequestHandler } from "express";
import { normalizeHowWeWorkContent } from "../../lib/content/how-we-work-content";
import { HowWeWorkPage } from "../models/HowWeWorkPage";
import { sendSuccess } from "../utils/http";

export const getHowWeWorkContent: RequestHandler = async (_req, res) => {
  const doc = await HowWeWorkPage.findOne({ key: "how-we-work" }).lean();
  sendSuccess(res, normalizeHowWeWorkContent(doc?.content));
};

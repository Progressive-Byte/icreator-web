import type { RequestHandler } from "express";
import { normalizePrefooterContent } from "../../lib/content/prefooter-content";
import { PrefooterPage } from "../models/PrefooterPage";
import { sendSuccess } from "../utils/http";

export const getPrefooterContent: RequestHandler = async (_req, res) => {
  const doc = await PrefooterPage.findOne({ key: "prefooter" }).lean();
  sendSuccess(res, normalizePrefooterContent(doc?.content));
};

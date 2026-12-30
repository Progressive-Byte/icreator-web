import type { RequestHandler } from "express";
import { normalizeVideosPageContent } from "../../lib/content/videos-page-content";
import { VideosPage } from "../models/VideosPage";
import { sendSuccess } from "../utils/http";

export const getVideosPageContent: RequestHandler = async (_req, res) => {
  const doc = await VideosPage.findOne({ key: "videos-page" }).lean();
  sendSuccess(res, normalizeVideosPageContent(doc?.content));
};

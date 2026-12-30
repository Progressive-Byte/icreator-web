import type { RequestHandler } from "express";
import { normalizeBlogPageContent } from "../../lib/content/blog-page-content";
import { BlogPage } from "../models/BlogPage";
import { sendSuccess } from "../utils/http";

export const getBlogPageContent: RequestHandler = async (_req, res) => {
  const doc = await BlogPage.findOne({ key: "blog-page" }).lean();
  sendSuccess(res, normalizeBlogPageContent(doc?.content));
};

import type { RequestHandler } from "express";
import { normalizeContactPageContent } from "../../lib/content/contact-page-content";
import { ContactPage } from "../models/ContactPage";
import { sendSuccess } from "../utils/http";

export const getContactPageContent: RequestHandler = async (_req, res) => {
  const doc = await ContactPage.findOne({ key: "contact-page" }).lean();
  sendSuccess(res, normalizeContactPageContent(doc?.content));
};

import type { RequestHandler } from "express";
import { normalizeServicesPageContent } from "../../lib/content/services-page-content";
import { ServicesPage } from "../models/ServicesPage";
import { sendSuccess } from "../utils/http";

export const getServicesPageContent: RequestHandler = async (_req, res) => {
  const doc = await ServicesPage.findOne({ key: "services-page" }).lean();
  sendSuccess(res, normalizeServicesPageContent(doc?.content));
};

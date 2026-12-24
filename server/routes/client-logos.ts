import type { RequestHandler } from "express";
import { normalizeClientLogos } from "../../lib/content/client-logos";
import { ClientLogos } from "../models/ClientLogos";
import { sendSuccess } from "../utils/http";

export const getClientLogos: RequestHandler = async (_req, res) => {
  const doc = await ClientLogos.findOne({ key: "client-logos" }).lean();
  sendSuccess(res, normalizeClientLogos(doc?.content));
};

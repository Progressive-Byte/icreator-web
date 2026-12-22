import type { RequestHandler } from "express";
import { Service } from "../models/Service";
import { HttpError, sendSuccess } from "../utils/http";
import { toPublicServiceRecord, type StoredService } from "../utils/service";

export const listServices: RequestHandler = async (_req, res) => {
  const docs = await Service.find().sort({ order: 1, title: 1 }).lean();
  sendSuccess(res, docs.map((doc) => toPublicServiceRecord(doc as StoredService)));
};

export const getService: RequestHandler = async (req, res) => {
  const rawSlug = req.params.slug;
  const slug = (Array.isArray(rawSlug) ? rawSlug[0] ?? "" : rawSlug).trim().toLowerCase();
  const doc = await Service.findOne({ slug }).lean();

  if (!doc) {
    throw new HttpError(404, "Service not found", "SERVICE_NOT_FOUND");
  }

  sendSuccess(res, toPublicServiceRecord(doc as StoredService));
};

import type { RequestHandler } from "express";
import { z } from "zod";
import { logoLimits, normalizeClientLogos } from "../../../lib/content/client-logos";
import { ClientLogos } from "../../models/ClientLogos";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";
import type { ClientLogosRecord } from "../../../types";

/** Exported for tests: the body the PATCH route accepts. */
export const contentSchema = z.object({
  logos: z
    .array(
      z.object({
        name: z.string().trim().max(logoLimits.name),
        src: siteImage(logoLimits.src).refine(Boolean, "Every logo needs an image"),
        aspect: z.number().positive().max(50),
      }),
    )
    .max(logoLimits.logos),
});

function toRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): ClientLogosRecord {
  return {
    content: normalizeClientLogos(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminClientLogos: RequestHandler = async (_req, res) => {
  const doc = await ClientLogos.findOne({ key: "client-logos" }).lean();
  sendSuccess(res, toRecord(doc));
};

export const updateAdminClientLogos: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await ClientLogos.findOneAndUpdate(
    { key: "client-logos" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toRecord(doc));
};

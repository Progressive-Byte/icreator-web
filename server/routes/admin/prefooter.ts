import type { RequestHandler } from "express";
import { z } from "zod";
import {
  normalizePrefooterContent,
  prefooterLimits,
} from "../../../lib/content/prefooter-content";
import { PrefooterPage } from "../../models/PrefooterPage";
import { HttpError, sendSuccess } from "../../utils/http";
import type { PrefooterRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "The logo needs a URL")
  .max(prefooterLimits.mediaUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

const crop = z
  .object({
    m00: z.number().gt(0).max(1),
    m11: z.number().gt(0).max(1),
    m02: z.number().min(0).lt(1),
    m12: z.number().min(0).lt(1),
  })
  .optional();

const contentSchema = z.object({
  logo: z.object({ src: imageUrl, alt: line(prefooterLimits.alt), crop }),
  opacity: z.number().min(0, "Opacity must be between 0 and 1").max(1, "Opacity must be between 0 and 1"),
});

function validationError(error: z.ZodError) {
  const message = error.issues
    .map((issue) => {
      const path = issue.path.join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join("; ");
  return new HttpError(422, message, "VALIDATION_ERROR");
}

function toPrefooterRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): PrefooterRecord {
  return {
    content: normalizePrefooterContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminPrefooter: RequestHandler = async (_req, res) => {
  const doc = await PrefooterPage.findOne({ key: "prefooter" }).lean();
  sendSuccess(res, toPrefooterRecord(doc));
};

export const updateAdminPrefooter: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const doc = await PrefooterPage.findOneAndUpdate(
    { key: "prefooter" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toPrefooterRecord(doc));
};

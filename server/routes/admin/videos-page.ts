import type { RequestHandler } from "express";
import { z } from "zod";
import {
  normalizeVideosPageContent,
  toVideoSource,
  videoLinkHelp,
  videosPageLimits as limits,
} from "../../../lib/content/videos-page-content";
import type { VideosPageRecord } from "../../../types";
import { VideosPage } from "../../models/VideosPage";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) => line(max).min(1, `${label} is required`);

const contentSchema = z.object({
  hero: z.object({
    heading: required(limits.heading, "Heading"),
    accent: line(limits.accent),
    paragraph: required(limits.paragraph, "Text"),
  }),
  groups: z
    .array(
      z.object({
        title: required(limits.categoryTitle, "Category name"),
        text: line(limits.categoryText),
        videos: z
          .array(
            z.object({
              title: required(limits.videoTitle, "Title"),
              thumb: siteImage(limits.mediaUrl).refine(Boolean, "Every video needs a picture"),
              videoUrl: line(limits.mediaUrl).refine(
                (value) => toVideoSource(value) !== null,
                videoLinkHelp,
              ),
            }),
          )
          .max(limits.videos),
      }),
    )
    .max(limits.categories),
});

function toRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): VideosPageRecord {
  return {
    content: normalizeVideosPageContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminVideosPage: RequestHandler = async (_req, res) => {
  sendSuccess(res, toRecord(await VideosPage.findOne({ key: "videos-page" }).lean()));
};

export const updateAdminVideosPage: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await VideosPage.findOneAndUpdate(
    { key: "videos-page" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toRecord(doc));
};

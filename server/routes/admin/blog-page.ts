import type { RequestHandler } from "express";
import { z } from "zod";
import { blogPageLimits, normalizeBlogPageContent } from "../../../lib/content/blog-page-content";
import { BlogPage } from "../../models/BlogPage";
import { HttpError, sendSuccess } from "../../utils/http";

import type { BlogPageRecord } from "../../../types";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) => line(max).min(1, `${label} is required`);

const contentSchema = z
  .object({
    hero: z.object({
      heading: required(blogPageLimits.heading, "Heading"),
      accent: line(blogPageLimits.accent),
      paragraph: required(blogPageLimits.paragraph, "Text"),
      linkLabel: line(blogPageLimits.linkLabel),
      linkHref: line(blogPageLimits.linkHref).refine(
        (value) => value === "" || /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(value),
        "Links must start with https://, /, #, mailto: or tel:",
      ),
    }),
    intro: z.object({
      heading: required(blogPageLimits.intro, "Heading"),
      accent: line(blogPageLimits.intro),
    }),
  })
  .refine(({ hero }) => !hero.linkLabel || hero.linkHref, "Add where the link goes");

function toRecord(doc: { content?: unknown; updatedAt?: Date | string } | null): BlogPageRecord {
  return {
    content: normalizeBlogPageContent(doc?.content),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

export const getAdminBlogPage: RequestHandler = async (_req, res) => {
  sendSuccess(res, toRecord(await BlogPage.findOne({ key: "blog-page" }).lean()));
};

export const updateAdminBlogPage: RequestHandler = async (req, res) => {
  const parsed = contentSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const doc = await BlogPage.findOneAndUpdate(
    { key: "blog-page" },
    { $set: { content: parsed.data } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  ).lean();

  sendSuccess(res, toRecord(doc));
};

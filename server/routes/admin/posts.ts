import type { RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { z } from "zod";
import { isFinished, postImageSizes, postLimits } from "../../../lib/content/posts";
import { locales } from "../../../lib/i18n/config";
import type { PostInput } from "../../../types";
import { Post } from "../../models/Post";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";
import { toPostRecord } from "../../utils/post";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) => line(max).min(1, `${label} is required`);

const pixels = z.number().int().min(1).max(20_000).optional();

const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heading"), text: required(postLimits.heading, "Heading") }),
  z.object({ type: z.literal("text"), text: required(postLimits.text, "Text") }),
  z.object({
    type: z.literal("image"),
    src: siteImage(postLimits.mediaUrl).refine(Boolean, "Every picture needs a file"),
    alt: line(postLimits.alt),
    width: pixels,
    height: pixels,
    size: z.enum(postImageSizes).optional(),
  }),
]);

const versionSchema = z.object({
  title: line(postLimits.title),
  excerpt: line(postLimits.excerpt),
  blocks: z.array(blockSchema).max(postLimits.blocks),
});

const postSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens in the address")
      .max(postLimits.slug)
      .optional(),
    coverImage: siteImage(postLimits.mediaUrl),
    showCover: z.boolean().optional(),
    status: z.enum(["draft", "published"]),
    publishedAt: z.iso.datetime(),
    versions: z.object({
      en: versionSchema.optional(),
      "zh-hant": versionSchema.optional(),
      "zh-hans": versionSchema.optional(),
    }),
  })
  .superRefine(({ status, coverImage, versions }, context) => {
    const issue = (message: string) => context.addIssue({ code: "custom", message });
    if (!titleOf(versions)) issue("Add a title");
    if (status === "draft") return;
    if (!coverImage) issue("Add a cover picture before publishing");
    if (!locales.some((locale) => isFinished(versions[locale]))) {
      issue("Add a title and some text in one language before publishing");
    }
  });

function titleOf(versions: PostInput["versions"]) {
  return locales.map((locale) => versions[locale]?.title.trim()).find(Boolean) ?? "";
}

function parse(body: unknown): PostInput {
  const parsed = postSchema.safeParse(body);
  if (parsed.success) return parsed.data;
  const message = parsed.error.issues
    .map(({ path, message }) => (path.length > 0 ? `${path.join(".")}: ${message}` : message))
    .join("; ");
  throw new HttpError(422, message, "VALIDATION_ERROR");
}

const notFound = () => new HttpError(404, "Article not found", "POST_NOT_FOUND");

function checkId(id: unknown) {
  if (typeof id !== "string" || !isValidObjectId(id)) throw notFound();
  return id;
}

/** A Chinese title gives no address, so the article gets one with its date: "article-20261229". */
async function freeSlug(publishedAt: string) {
  const base = `article-${publishedAt.slice(0, 10).replaceAll("-", "")}`;
  for (let n = 1; ; n += 1) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!(await Post.exists({ slug }))) return slug;
  }
}

async function saveUnlessTaken<T>(slug: string, save: () => Promise<T>) {
  try {
    return await save();
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      throw new HttpError(409, `Another article already uses the address "${slug}"`, "SLUG_TAKEN");
    }
    throw error;
  }
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const listAdminPosts: RequestHandler = async (req, res) => {
  const page = Math.max(Math.trunc(Number(req.query.page)) || 1, 1);
  const pageSize = Math.min(Math.max(Math.trunc(Number(req.query.pageSize)) || 20, 1), 100);
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const filter = query ? { title: new RegExp(escapeRegex(query), "i") } : {};

  const [items, total] = await Promise.all([
    Post.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    Post.countDocuments(filter),
  ]);

  sendSuccess(res, { items: items.map(toPostRecord), page, pageSize, total });
};

export const getAdminPost: RequestHandler = async (req, res) => {
  const post = await Post.findById(checkId(req.params.id)).lean();
  if (!post) throw notFound();
  sendSuccess(res, toPostRecord(post));
};

export const createPost: RequestHandler = async (req, res) => {
  const input = parse(req.body);
  const slug = input.slug ?? (await freeSlug(input.publishedAt));
  const post = await saveUnlessTaken(slug, () =>
    Post.create({ ...input, slug, title: titleOf(input.versions) }),
  );
  sendSuccess(res, toPostRecord(post.toObject()), 201);
};

/** Replaces the article; without an address it keeps the one it has. */
export const updatePost: RequestHandler = async (req, res) => {
  const id = checkId(req.params.id);
  const { slug, ...input } = parse(req.body);
  const post = await saveUnlessTaken(slug ?? "", () =>
    Post.findByIdAndUpdate(
      id,
      { $set: { ...input, ...(slug ? { slug } : {}), title: titleOf(input.versions) } },
      { returnDocument: "after", runValidators: true },
    ).lean(),
  );
  if (!post) throw notFound();
  sendSuccess(res, toPostRecord(post));
};

export const deletePost: RequestHandler = async (req, res) => {
  const id = checkId(req.params.id);
  if (!(await Post.findByIdAndDelete(id).lean())) throw notFound();
  sendSuccess(res, { id });
};

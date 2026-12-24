import type { RequestHandler } from "express";
import { z } from "zod";
import { projectCaseTypes, projectCategories, projectSectors } from "../../../lib/data/project-filters";
import { Project } from "../../models/Project";
import { cropSchema } from "../../utils/crop";
import { HttpError, sendSuccess } from "../../utils/http";

/* ------------------------------------------------------------------ */
/* Validation: mirrors ProjectContent in types/content.ts              */
/* ------------------------------------------------------------------ */

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "Every image needs a URL")
  .max(500)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

/** Gallery images render through next/image, which only accepts local and Cloudinary files. */
const galleryImage = z.object({
  src: imageUrl.refine(
    (value) => /^(\/(?!\/)|https:\/\/res\.cloudinary\.com\/)/i.test(value),
    "Upload gallery images instead of linking to another site",
  ),
  alt: line(300),
  width: z.number().int().min(1).max(20_000),
  height: z.number().int().min(1).max(20_000),
  span: z.enum(["full", "half"]),
});

// Filter values must match the lists the work page filters by, or the project never shows up.
const sectorKey = z.enum(projectSectors.slice(1) as [string, ...string[]]);
const caseType = z.enum(projectCaseTypes.slice(1) as [string, ...string[]]);
const category = z.enum(projectCategories.slice(1) as [string, ...string[]]);

const tagList = (max: number) => z.array(required(40, "Tag")).max(max);

const contentSchema = z.object({
  heroTitle: required(120, "Hero title"),
  heroAccent: line(120),
  sector: required(80, "Sector label"),
  sectorKey,
  caseType,
  categories: z.array(category).min(1, "Pick at least one service category").max(6),
  tags: tagList(4),
  resultLine: line(120),
  cover: z.object({ src: imageUrl, alt: line(300), crop: cropSchema }),
  imageTags: tagList(4),
  heroTags: tagList(6),
  // May be empty: older projects only have a cover, and must stay editable.
  gallery: z.array(galleryImage).max(60),
});

type ProjectContentInput = z.infer<typeof contentSchema>;

const slugValue = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens in the slug")
  .max(160);

const projectFields = {
  title: required(160, "Title"),
  slug: slugValue.optional(),
  summary: required(280, "Summary"),
  featured: z.boolean().optional(),
  order: z.number().int().min(0).max(10_000).optional(),
  publishedAt: z.coerce.date().optional(),
  content: contentSchema,
};

/** Exported for tests: the body POST /admin/projects accepts. */
export const createSchema = z.object(projectFields);
const updateSchema = z.object(projectFields).partial();

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

function isDuplicateKey(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function validationError(error: z.ZodError) {
  const message = error.issues
    .map((issue) => {
      const path = issue.path.filter((part) => part !== "content").join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join("; ");
  return new HttpError(422, message, "VALIDATION_ERROR");
}

/** Top-level fields kept in step with `content`, for search and older readers. */
export function derivedFields(content: ProjectContentInput) {
  return {
    coverImage: content.cover.src,
    tech: content.tags,
    images: content.gallery.map((item) => item.src),
  };
}

/* ------------------------------------------------------------------ */
/* Handlers                                                            */
/* ------------------------------------------------------------------ */

export const listAdminProjects: RequestHandler = async (req, res) => {
  const page = clamp(Number(req.query.page) || 1, 1, 10_000);
  const pageSize = clamp(Number(req.query.pageSize) || 20, 1, 100);
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

  const filter: Record<string, unknown> = {};

  if (req.query.featured === "true") {
    filter.featured = true;
  }

  if (query) {
    const pattern = new RegExp(escapeRegex(query), "i");
    filter.$or = [
      { title: pattern },
      { slug: pattern },
      { summary: pattern },
      { tech: pattern },
      { "content.sector": pattern },
      { "content.caseType": pattern },
      { "content.categories": pattern },
    ];
  }

  const [items, total] = await Promise.all([
    Project.find(filter)
      .sort({ order: 1, publishedAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    Project.countDocuments(filter),
  ]);

  sendSuccess(res, { items, page, pageSize, total });
};

export const getAdminProject: RequestHandler = async (req, res) => {
  const project = await Project.findById(req.params.id).lean();

  if (!project) {
    throw new HttpError(404, "Project not found", "PROJECT_NOT_FOUND");
  }

  sendSuccess(res, project);
};

export const createProject: RequestHandler = async (req, res) => {
  const parsed = createSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const { content, ...input } = parsed.data;
  const slug = input.slug ?? slugify(input.title);

  if (!slug) {
    throw new HttpError(422, "Could not derive a slug from the title", "VALIDATION_ERROR");
  }

  try {
    const project = await Project.create({
      ...input,
      slug,
      content,
      ...derivedFields(content),
    });
    sendSuccess(res, project.toObject(), 201);
  } catch (error) {
    if (isDuplicateKey(error)) {
      throw new HttpError(409, `A project with slug "${slug}" already exists`, "SLUG_TAKEN");
    }
    throw error;
  }
};

export const updateProject: RequestHandler = async (req, res) => {
  const parsed = updateSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const project = await Project.findById(req.params.id);

  if (!project) {
    throw new HttpError(404, "Project not found", "PROJECT_NOT_FOUND");
  }

  const input = parsed.data;

  if (input.title !== undefined) project.title = input.title;
  if (input.slug !== undefined) project.slug = input.slug;
  if (input.summary !== undefined) project.summary = input.summary;
  if (input.featured !== undefined) project.featured = input.featured;
  if (input.order !== undefined) project.order = input.order;
  if (input.publishedAt !== undefined) project.publishedAt = input.publishedAt;

  if (input.content !== undefined) {
    const { content } = input;
    const derived = derivedFields(content);

    project.content = content;
    project.coverImage = derived.coverImage;
    project.tech = derived.tech;
    project.images = derived.images;
    // `content` is a Mixed path, so Mongoose only saves it when told it changed.
    project.markModified("content");
  }

  try {
    await project.save();
    sendSuccess(res, project.toObject());
  } catch (error) {
    if (isDuplicateKey(error)) {
      throw new HttpError(409, `A project with slug "${project.slug}" already exists`, "SLUG_TAKEN");
    }
    throw error;
  }
};

export const deleteProject: RequestHandler = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id).lean();

  if (!project) {
    throw new HttpError(404, "Project not found", "PROJECT_NOT_FOUND");
  }

  sendSuccess(res, { id: String(project._id) });
};

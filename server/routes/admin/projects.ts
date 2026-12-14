import type { RequestHandler } from "express";
import { z } from "zod";
import { Project } from "../../models/Project";
import { HttpError, sendSuccess } from "../../utils/http";

const urlOrEmpty = z
  .string()
  .trim()
  .max(500)
  .refine((value) => value === "" || /^(https?:\/\/|\/)/i.test(value), "Enter a full URL")
  .optional();

const slugValue = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens")
  .max(160);

const projectFields = {
  title: z.string().trim().min(1).max(160),
  slug: slugValue.optional(),
  summary: z.string().trim().min(1).max(280),
  description: z.string().trim().max(20_000).optional(),
  tech: z.array(z.string().trim().min(1).max(40)).max(40).optional(),
  coverImage: urlOrEmpty,
  images: z.array(z.string().trim().max(500)).max(30).optional(),
  liveUrl: urlOrEmpty,
  repoUrl: urlOrEmpty,
  featured: z.boolean().optional(),
  order: z.number().int().min(0).max(10_000).optional(),
  publishedAt: z.coerce.date().optional(),
};

const createSchema = z.object(projectFields);
const updateSchema = z.object(projectFields).partial();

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

function cleanImages(images?: string[]) {
  return images?.map((image) => image.trim()).filter(Boolean);
}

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
    filter.$or = [{ title: pattern }, { slug: pattern }, { summary: pattern }, { tech: pattern }];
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
    const message = parsed.error.issues.map((issue) => issue.message).join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const input = parsed.data;
  const slug = input.slug ?? slugify(input.title);

  if (!slug) {
    throw new HttpError(422, "Could not derive a slug from the title", "VALIDATION_ERROR");
  }

  try {
    const project = await Project.create({
      ...input,
      slug,
      images: cleanImages(input.images),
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
    const message = parsed.error.issues.map((issue) => issue.message).join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const project = await Project.findById(req.params.id);

  if (!project) {
    throw new HttpError(404, "Project not found", "PROJECT_NOT_FOUND");
  }

  const input = parsed.data;

  if (input.title !== undefined) project.title = input.title;
  if (input.slug !== undefined) project.slug = input.slug;
  if (input.summary !== undefined) project.summary = input.summary;
  if (input.description !== undefined) project.description = input.description;
  if (input.tech !== undefined) project.tech = input.tech;
  if (input.coverImage !== undefined) project.coverImage = input.coverImage;
  if (input.images !== undefined) project.images = cleanImages(input.images) ?? [];
  if (input.liveUrl !== undefined) project.liveUrl = input.liveUrl;
  if (input.repoUrl !== undefined) project.repoUrl = input.repoUrl;
  if (input.featured !== undefined) project.featured = input.featured;
  if (input.order !== undefined) project.order = input.order;
  if (input.publishedAt !== undefined) project.publishedAt = input.publishedAt;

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

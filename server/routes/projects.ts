import type { RequestHandler } from "express";
import { Project } from "../models/Project";
import { HttpError, sendSuccess } from "../utils/http";
import { toPublicProject } from "../utils/project";

export const listProjects: RequestHandler = async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 12, 1), 50);
  const filter = req.query.featured === "true" ? { featured: true } : {};

  const projects = await Project.find(filter)
    .sort({ order: 1, publishedAt: -1 })
    .limit(limit)
    .lean();

  sendSuccess(res, projects.map((project) => toPublicProject(project)));
};

export const getProject: RequestHandler = async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug }).lean();

  if (!project) {
    throw new HttpError(404, "Project not found", "PROJECT_NOT_FOUND");
  }

  sendSuccess(res, toPublicProject(project));
};

import type { RequestHandler } from "express";
import { Post } from "../models/Post";
import { HttpError, sendSuccess } from "../utils/http";

export const listPosts: RequestHandler = async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);

  const posts = await Post.find({ status: "published" })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();

  sendSuccess(res, posts);
};

export const getPost: RequestHandler = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, status: "published" }).lean();

  if (!post) {
    throw new HttpError(404, "Post not found", "POST_NOT_FOUND");
  }

  sendSuccess(res, post);
};

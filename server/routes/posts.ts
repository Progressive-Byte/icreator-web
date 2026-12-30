import type { RequestHandler } from "express";
import { Post } from "../models/Post";
import { HttpError, sendSuccess } from "../utils/http";
import { toPost, toPostSummary } from "../utils/post";

const MAX_POSTS = 500;

/** Published articles, newest first, without their text. */
export const listPosts: RequestHandler = async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || MAX_POSTS, 1), MAX_POSTS);

  const posts = await Post.find({ status: "published" })
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(limit)
    .lean();

  sendSuccess(
    res,
    posts.map(toPostSummary).filter(({ versions }) => Object.keys(versions).length > 0),
  );
};

export const getPost: RequestHandler = async (req, res) => {
  const doc = await Post.findOne({ slug: String(req.params.slug), status: "published" }).lean();
  const post = doc && toPost(doc);

  if (!post || Object.keys(post.versions).length === 0) {
    throw new HttpError(404, "Post not found", "POST_NOT_FOUND");
  }

  sendSuccess(res, post);
};

import { timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";
import { env } from "../config/env";
import { HttpError } from "../utils/http";

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export const requireAdminKey: RequestHandler = (req, _res, next) => {
  if (!env.ADMIN_API_KEY) {
    throw new HttpError(503, "Admin API key is not configured", "ADMIN_DISABLED");
  }

  const provided = req.header("x-admin-key");

  if (!provided || !safeEqual(provided, env.ADMIN_API_KEY)) {
    throw new HttpError(401, "Invalid admin key", "UNAUTHORIZED");
  }

  next();
};

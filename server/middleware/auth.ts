import type { RequestHandler } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { HttpError } from "../utils/http";
import { requireAdminKey } from "./admin";

export type AuthPayload = {
  id: string;
  email: string;
  role: "admin" | "editor";
  name?: string;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: AuthPayload;
    }
  }
}

export function signToken(user: AuthPayload) {
  return jwt.sign(
    { email: user.email, role: user.role, name: user.name },
    env.JWT_SECRET,
    { subject: user.id, expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"] },
  );
}

function verifyToken(token: string): AuthPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET);

  if (
    typeof decoded !== "object" ||
    decoded === null ||
    typeof decoded.sub !== "string" ||
    typeof decoded.email !== "string"
  ) {
    throw new HttpError(401, "Invalid token payload", "UNAUTHORIZED");
  }

  return {
    id: decoded.sub,
    email: decoded.email,
    role: decoded.role === "admin" ? "admin" : "editor",
    name: typeof decoded.name === "string" ? decoded.name : undefined,
  };
}

export const requireAuth: RequestHandler = (req, _res, next) => {
  const header = req.header("authorization");

  if (!header || !header.startsWith("Bearer ")) {
    throw new HttpError(401, "Authentication required", "UNAUTHORIZED");
  }

  try {
    req.auth = verifyToken(header.slice(7).trim());
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(401, "Invalid or expired token", "UNAUTHORIZED");
  }

  next();
};

export const requireAdmin: RequestHandler = (req, res, next) => {
  requireAuth(req, res, (error?: unknown) => {
    if (error) {
      next(error);
      return;
    }

    if (req.auth?.role !== "admin") {
      next(new HttpError(403, "Admin access required", "FORBIDDEN"));
      return;
    }

    next();
  });
};

export const requireAdminOrKey: RequestHandler = (req, res, next) => {
  const header = req.header("authorization");

  if (header?.startsWith("Bearer ")) {
    requireAuth(req, res, next);
    return;
  }

  requireAdminKey(req, res, next);
};

import bcrypt from "bcryptjs";
import type { RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { signToken } from "../middleware/auth";
import { User } from "../models/User";
import { HttpError, sendSuccess } from "../utils/http";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(200),
});

export const login: RequestHandler = async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new HttpError(422, "Email and password are required", "VALIDATION_ERROR");
  }

  const email = parsed.data.email.toLowerCase();
  const user = await User.findOne({ email }).select("+passwordHash");

  if (!user) {
    throw new HttpError(401, "Invalid email or password", "INVALID_CREDENTIALS");
  }

  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);

  if (!valid) {
    throw new HttpError(401, "Invalid email or password", "INVALID_CREDENTIALS");
  }

  const lastLoginAt = new Date();
  await User.updateOne({ _id: user._id }, { lastLoginAt });

  const role = user.role === "admin" ? "admin" : "editor";
  const token = signToken({
    id: String(user._id),
    email: user.email,
    role,
    name: user.name,
  });

  sendSuccess(res, {
    token,
    user: {
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role,
      lastLoginAt: lastLoginAt.toISOString(),
    },
  });
};

export const getCurrentUser: RequestHandler = async (req, res) => {
  const user = await User.findById(req.auth?.id).lean();

  if (!user) {
    throw new HttpError(401, "Account no longer exists", "UNAUTHORIZED");
  }

  sendSuccess(res, {
    _id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    lastLoginAt: user.lastLoginAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  });
};

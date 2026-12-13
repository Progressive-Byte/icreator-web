import type { RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { Message } from "../models/Message";
import { HttpError, sendSuccess } from "../utils/http";

export const contactLimiter = rateLimit({
  windowMs: 60_000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

const optionalText = (max: number) => z.string().trim().max(max).optional();

const contactSchema = z.object({
  intent: optionalText(40),
  name: z.string().trim().min(2).max(80),
  company: optionalText(120),
  email: z.string().trim().email().max(254),
  phone: optionalText(40),
  service: optionalText(80),
  timeframe: optionalText(40),
  subject: z.string().trim().min(3).max(120).optional(),
  message: z.string().trim().min(10).max(5000),
});

export const submitContact: RequestHandler = async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.issues.map((issue) => issue.message).join("; ");
    throw new HttpError(422, message, "VALIDATION_ERROR");
  }

  const { subject, ...input } = parsed.data;
  const fallbackSubject =
    [input.intent, input.service].filter(Boolean).join(" · ") || "Website enquiry";
  const message = await Message.create({ ...input, subject: subject ?? fallbackSubject });
  sendSuccess(res, { id: message.id }, 201);
};

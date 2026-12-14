import type { RequestHandler } from "express";
import { z } from "zod";
import { Message } from "../../models/Message";
import { HttpError, sendSuccess } from "../../utils/http";

const statuses = ["new", "read", "archived"] as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const listMessages: RequestHandler = async (req, res) => {
  const page = clamp(Number(req.query.page) || 1, 1, 10_000);
  const pageSize = clamp(Number(req.query.pageSize) || 20, 1, 100);
  const status =
    typeof req.query.status === "string" &&
    (statuses as readonly string[]).includes(req.query.status)
      ? req.query.status
      : undefined;
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

  const filter: Record<string, unknown> = {};

  if (status) {
    filter.status = status;
  }

  if (query) {
    const pattern = new RegExp(escapeRegex(query), "i");
    filter.$or = [
      { name: pattern },
      { email: pattern },
      { company: pattern },
      { subject: pattern },
      { message: pattern },
    ];
  }

  const [items, total] = await Promise.all([
    Message.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    Message.countDocuments(filter),
  ]);

  sendSuccess(res, { items, page, pageSize, total });
};

export const getMessage: RequestHandler = async (req, res) => {
  const message = await Message.findById(req.params.id).lean();

  if (!message) {
    throw new HttpError(404, "Message not found", "MESSAGE_NOT_FOUND");
  }

  sendSuccess(res, message);
};

const updateSchema = z.object({
  status: z.enum(statuses),
});

export const updateMessage: RequestHandler = async (req, res) => {
  const parsed = updateSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new HttpError(422, "Status must be new, read or archived", "VALIDATION_ERROR");
  }

  const message = await Message.findByIdAndUpdate(
    req.params.id,
    { status: parsed.data.status },
    { returnDocument: "after", runValidators: true },
  ).lean();

  if (!message) {
    throw new HttpError(404, "Message not found", "MESSAGE_NOT_FOUND");
  }

  sendSuccess(res, message);
};

export const deleteMessage: RequestHandler = async (req, res) => {
  const message = await Message.findByIdAndDelete(req.params.id).lean();

  if (!message) {
    throw new HttpError(404, "Message not found", "MESSAGE_NOT_FOUND");
  }

  sendSuccess(res, { id: String(message._id) });
};

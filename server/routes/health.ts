import type { RequestHandler } from "express";
import { sendSuccess } from "../utils/http";

export const healthCheck: RequestHandler = (_req, res) => {
  sendSuccess(res, {
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
};

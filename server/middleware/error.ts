import type { ErrorRequestHandler } from "express";
import { HttpError, sendError } from "../utils/http";
import { logger } from "../utils/logger";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) {
    sendError(res, error);
    return;
  }

  if (error instanceof Error && error.name === "ValidationError") {
    sendError(res, new HttpError(422, error.message, "VALIDATION_ERROR"));
    return;
  }

  if (error instanceof Error && error.name === "MulterError") {
    const code = "code" in error ? String(error.code) : "UPLOAD_ERROR";
    const status = code === "LIMIT_FILE_SIZE" ? 413 : 422;
    const message = code === "LIMIT_FILE_SIZE" ? "Each file must be 8 MB or smaller" : "Upload rejected";
    sendError(res, new HttpError(status, message, code));
    return;
  }

  logger.error("Unhandled request error", error);
  sendError(res, new HttpError(500, "Internal server error", "INTERNAL_ERROR"));
};

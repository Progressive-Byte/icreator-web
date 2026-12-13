import type { Response } from "express";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public code = "REQUEST_FAILED",
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export function sendSuccess<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data });
}

export function sendError(res: Response, error: HttpError) {
  return res.status(error.status).json({
    success: false,
    error: { code: error.code, message: error.message },
  });
}

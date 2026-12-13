import type { RequestHandler } from "express";
import { HttpError, sendError } from "../utils/http";

export const notFound: RequestHandler = (_req, res) => {
  sendError(res, new HttpError(404, "Route not found", "NOT_FOUND"));
};

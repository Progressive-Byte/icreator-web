import { rateLimit } from "express-rate-limit";
import type { RequestHandler } from "express";
import multer from "multer";
import { cloudinary, cloudinaryConfigured } from "../config/cloudinary";
import { env } from "../config/env";
import { HttpError, sendSuccess } from "../utils/http";
import { logger } from "../utils/logger";
import { trimTransparentMargin } from "../utils/trimImage";
import type { UploadedImage } from "../../types";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 5, fields: 10 },
  fileFilter: (_req, file, cb) => {
    if (!allowedTypes.has(file.mimetype)) {
      cb(new HttpError(415, `Unsupported image type: ${file.mimetype}`, "UNSUPPORTED_MEDIA_TYPE"));
      return;
    }
    cb(null, true);
  },
});

export const uploadLimiter = rateLimit({
  windowMs: 60_000,
  // The gallery uploader sends one file per request, up to 60 for a project.
  limit: 120,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export const uploadFiles = upload.array("files", 5);

function uploadBuffer(buffer: Buffer): Promise<UploadedImage> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: env.CLOUDINARY_FOLDER },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload failed"));
          return;
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width ?? 0,
          height: result.height ?? 0,
          format: result.format ?? "",
        });
      },
    );

    stream.end(buffer);
  });
}

export const uploadImages: RequestHandler = async (req, res) => {
  if (!cloudinaryConfigured) {
    throw new HttpError(503, "Cloudinary is not configured", "CLOUDINARY_NOT_CONFIGURED");
  }

  const files = Array.isArray(req.files) ? req.files : [];

  if (files.length === 0) {
    throw new HttpError(422, 'No files provided under the "files" field', "NO_FILES");
  }

  // Strip transparent margins (e.g. design-tool exports with padding and rounded corners) so
  // covers fill their frames instead of showing a strip along the edges.
  // Logos ask to skip this: their transparent edges are part of the artwork.
  const keepEdges = req.query.keepEdges === "1";
  const buffers = await Promise.all(
    files.map((file) =>
      keepEdges ? file.buffer : trimTransparentMargin(file.buffer).catch((error: unknown) => {
        logger.error("Could not trim the uploaded image; uploading it unchanged", error);
        return file.buffer;
      }),
    ),
  );

  const images = await Promise.all(buffers.map((buffer) => uploadBuffer(buffer))).catch(
    (error: unknown) => {
      logger.error("Cloudinary upload failed", error);
      throw new HttpError(
        502,
        "Cloudinary rejected the upload. Check that the API key has create/upload permission.",
        "CLOUDINARY_UPLOAD_FAILED",
      );
    },
  );

  sendSuccess(res, images, 201);
};

export const deleteUpload: RequestHandler = async (req, res) => {
  if (!cloudinaryConfigured) {
    throw new HttpError(503, "Cloudinary is not configured", "CLOUDINARY_NOT_CONFIGURED");
  }

  const publicId = req.query.publicId;

  if (typeof publicId !== "string" || publicId.length === 0) {
    throw new HttpError(422, "publicId query parameter is required", "VALIDATION_ERROR");
  }

  const result = await cloudinary.uploader.destroy(publicId);

  if (result.result !== "ok" && result.result !== "not found") {
    throw new HttpError(502, "Cloudinary could not delete the image", "CLOUDINARY_DELETE_FAILED");
  }

  sendSuccess(res, { result: result.result });
};

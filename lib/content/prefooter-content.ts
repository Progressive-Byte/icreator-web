import type { PrefooterContent, ProjectMedia } from "../../types";
import type { ImageCrop } from "../image-crop";

/** Limits shared by the admin form validation and the API schema. */
export const prefooterLimits = {
  alt: 300,
  mediaUrl: 500,
} as const;

const defaultLogo: ProjectMedia = { src: "/images/mask.png", alt: "" };

export const defaultPrefooterContent: PrefooterContent = {
  logo: defaultLogo,
  opacity: 0.72,
};

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown, fallback: string) {
  return typeof value === "string" ? value : fallback;
}

function asCrop(value: unknown): ImageCrop | undefined {
  if (!isRecord(value)) return undefined;

  const { m00, m11, m02, m12 } = value;
  if (
    typeof m00 !== "number" ||
    typeof m11 !== "number" ||
    typeof m02 !== "number" ||
    typeof m12 !== "number"
  ) {
    return undefined;
  }

  return { m00, m11, m02, m12 };
}

function asMedia(value: unknown, fallback: ProjectMedia): ProjectMedia {
  if (!isRecord(value)) {
    return { src: fallback.src, alt: fallback.alt, ...(fallback.crop ? { crop: { ...fallback.crop } } : {}) };
  }

  const src = typeof value.src === "string" ? value.src.trim() : "";
  if (!src) {
    return { src: fallback.src, alt: fallback.alt, ...(fallback.crop ? { crop: { ...fallback.crop } } : {}) };
  }

  const alt = asText(value.alt, "");
  const crop = asCrop(value.crop);
  return { src, alt, ...(crop ? { crop } : {}) };
}

function asOpacity(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return defaultPrefooterContent.opacity;
  return Math.min(1, Math.max(0, value));
}

/** Fills missing Prefooter fields from the defaults while preserving explicit empty values. */
export function normalizePrefooterContent(value: unknown): PrefooterContent {
  const root = isRecord(value) ? value : {};

  return {
    logo: asMedia(root.logo, defaultLogo),
    opacity: asOpacity(root.opacity),
  };
}

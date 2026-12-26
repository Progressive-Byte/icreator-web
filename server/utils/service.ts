import type { ImageCrop } from "../../lib/image-crop";
import { emptyServiceDetailContent } from "../../lib/content/services-content";
import { serviceTones } from "../../types/content";
import type {
  ImageFocus,
  ServiceDetailContent,
  ServiceRecord,
  ServiceRecent,
  ServiceTone,
} from "../../types/content";

export type StoredService = {
  _id: unknown;
  slug?: unknown;
  order?: unknown;
  title?: unknown;
  shortTitle?: unknown;
  exploreLabel?: unknown;
  description?: unknown;
  art?: unknown;
  cardStyle?: unknown;
  cardImage?: unknown;
  cardFocus?: unknown;
  shortDescription?: unknown;
  onHomepage?: unknown;
  homepageLink?: unknown;
  pageLink?: unknown;
  tone?: unknown;
  chips?: unknown;
  recent?: unknown;
  content?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
};

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function textList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asCrop(value: unknown): ImageCrop | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;

  const { m00, m11, m02, m12 } = value as Record<string, unknown>;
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

function asFocus(value: unknown): ImageFocus | undefined {
  const { x, y } = record(value);
  return typeof x === "number" && typeof y === "number" ? { x, y } : undefined;
}

function asTone(value: unknown): ServiceTone {
  return typeof value === "string" && (serviceTones as readonly string[]).includes(value)
    ? (value as ServiceTone)
    : "blue";
}

function asIso(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" || typeof value === "number") {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString();
  }
  return "";
}

export function toPublicServiceRecord(doc: StoredService): ServiceRecord {
  const recentRaw = record(doc.recent);
  const thumbCrop = asCrop(recentRaw.thumbCrop);
  const recent: ServiceRecent = {
    project: text(recentRaw.project),
    company: text(recentRaw.company),
    thumb: text(recentRaw.thumb),
    ...(thumbCrop ? { thumbCrop } : {}),
  };

  const contentRaw = doc.content;
  const content: ServiceDetailContent =
    contentRaw && typeof contentRaw === "object" && !Array.isArray(contentRaw)
      ? (contentRaw as ServiceDetailContent)
      : emptyServiceDetailContent();

  const focus = asFocus(doc.cardFocus);

  return {
    _id: String(doc._id),
    slug: text(doc.slug),
    order: typeof doc.order === "number" ? doc.order : 0,
    title: text(doc.title),
    shortTitle: text(doc.shortTitle),
    exploreLabel: text(doc.exploreLabel),
    description: text(doc.description),
    art: text(doc.art),
    ...(doc.cardStyle === "art" || doc.cardStyle === "cover" ? { cardStyle: doc.cardStyle } : {}),
    cardImage: text(doc.cardImage),
    ...(focus ? { cardFocus: focus } : {}),
    shortDescription: text(doc.shortDescription),
    ...(typeof doc.onHomepage === "boolean" ? { onHomepage: doc.onHomepage } : {}),
    homepageLink: text(doc.homepageLink),
    ...(typeof doc.pageLink === "string" ? { pageLink: doc.pageLink } : {}),
    tone: asTone(doc.tone),
    chips: textList(doc.chips),
    recent,
    content,
    createdAt: asIso(doc.createdAt),
    updatedAt: asIso(doc.updatedAt),
  };
}

import type { Post, PostBlock, PostImageBlock, PostImageSize, PostVersion } from "../../types";
import { locales, type Locale } from "../i18n/config";

/** Limits shared by the admin form validation and the API schema. */
export const postLimits = {
  title: 160,
  excerpt: 300,
  heading: 200,
  text: 20_000,
  alt: 300,
  mediaUrl: 500,
  slug: 160,
  blocks: 100,
} as const;

export const postImageSizes = ["small", "medium", "full", "original"] as const satisfies readonly PostImageSize[];

/** The widest a picture in an article gets, in pixels. */
export const postImageMaxWidth = 1000;

/** How wide a picture is shown when there is room for it. Narrow screens scale it down. */
export function postImageWidth({ size, width }: PostImageBlock) {
  if (size === "small") return 480;
  // As wide as the text.
  if (size === "medium") return 760;
  if (size === "original" && width) return Math.min(width, postImageMaxWidth);
  return postImageMaxWidth;
}

/** A language is shown on the site once it has a title and something to read. */
export const isFinished = (version?: PostVersion) =>
  Boolean(version?.title.trim() && version.blocks.length > 0);

/** Which languages to try, best first. Readers of one Chinese can read the other. */
const readingOrder: Record<Locale, readonly Locale[]> = {
  en: ["en", "zh-hant", "zh-hans"],
  "zh-hant": ["zh-hant", "zh-hans", "en"],
  "zh-hans": ["zh-hans", "zh-hant", "en"],
};

/** The article in the language of the page, or in the closest one it was written in. */
export function pickVersion<T>(versions: Partial<Record<Locale, T>>, locale: Locale) {
  for (const candidate of readingOrder[locale]) {
    const version = versions[candidate];
    if (version) return { locale: candidate, version };
  }
  return null;
}

const text = (value: unknown) => (typeof value === "string" ? value : "");
const pixels = (value: unknown) => (typeof value === "number" && value > 0 ? value : undefined);

function normalizeBlock(value: unknown): PostBlock[] {
  const block = (value ?? {}) as Record<string, unknown>;
  if (block.type === "image") {
    const src = text(block.src);
    const [width, height] = [pixels(block.width), pixels(block.height)];
    const size = postImageSizes.find((option) => option === block.size);
    return src
      ? [
          {
            type: "image",
            src,
            alt: text(block.alt),
            ...(width && height ? { width, height } : {}),
            ...(size ? { size } : {}),
          },
        ]
      : [];
  }
  if (block.type !== "heading" && block.type !== "text") return [];
  return text(block.text).trim() ? [{ type: block.type, text: text(block.text) }] : [];
}

function normalizeVersion(value: unknown): PostVersion {
  const version = (value ?? {}) as Record<string, unknown>;
  return {
    title: text(version.title),
    excerpt: text(version.excerpt),
    blocks: Array.isArray(version.blocks) ? version.blocks.flatMap(normalizeBlock) : [],
  };
}

/** The languages of a stored article that hold any text. */
export function normalizeVersions(value: unknown): Post["versions"] {
  const stored = (value ?? {}) as Partial<Record<Locale, unknown>>;
  return Object.fromEntries(
    locales
      .map((locale) => [locale, normalizeVersion(stored[locale])] as const)
      .filter(([, { title, excerpt, blocks }]) => title || excerpt || blocks.length > 0),
  );
}

/** Paragraphs of a text block: an empty line starts a new one. */
export const toParagraphs = (value: string) =>
  value
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

/** The summary for search results; the start of the text when none was written. */
export function describePost({ excerpt, blocks }: PostVersion) {
  if (excerpt.trim()) return excerpt.trim();
  const first = blocks.find((block) => block.type === "text");
  const start = first ? toParagraphs(first.text)[0].replace(/\s+/g, " ") : "";
  return start.length > 160 ? `${start.slice(0, 159).trimEnd()}…` : start;
}

/** "29 December 2026" or "2026年12月29日". Dates are stored without a time, in UTC. */
export function formatPostDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "zh-CN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(value));
}

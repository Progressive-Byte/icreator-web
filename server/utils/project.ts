import type { Project, ProjectGalleryImage } from "../../types";

export type StoredProject = {
  _id: unknown;
  title: string;
  slug: string;
  summary: string;
  tech?: string[];
  coverImage?: string | null;
  featured?: boolean;
  order?: number;
  publishedAt?: Date | string;
  content?: unknown;
};

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" && value ? value : fallback;
}

function list<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function record<T>(value: unknown): T | undefined {
  return value && typeof value === "object" ? (value as T) : undefined;
}

/** Keeps only images the page can lay out: a source and a real size. */
function gallery(value: unknown): ProjectGalleryImage[] {
  return list<Partial<ProjectGalleryImage>>(value).flatMap((item) => {
    if (!item?.src || !(Number(item.width) > 0) || !(Number(item.height) > 0)) return [];
    return [
      {
        src: item.src,
        alt: text(item.alt),
        width: Number(item.width),
        height: Number(item.height),
        span: item.span === "half" ? "half" : "full",
      },
    ];
  });
}

export function toPublicProject(doc: StoredProject): Project {
  const content = record<Partial<Project>>(doc.content) ?? {};
  const tags = list<string>(content.tags).length > 0 ? list<string>(content.tags) : list<string>(doc.tech);
  const heroTags = list<string>(content.heroTags);

  return {
    _id: String(doc._id),
    slug: doc.slug,
    order: typeof doc.order === "number" ? doc.order : 0,
    featured: Boolean(doc.featured),
    publishedAt:
      doc.publishedAt instanceof Date
        ? doc.publishedAt.toISOString()
        : text(doc.publishedAt, new Date(0).toISOString()),

    title: doc.title,
    heroTitle: text(content.heroTitle, doc.title),
    heroAccent: text(content.heroAccent),
    sector: text(content.sector),
    sectorKey: text(content.sectorKey),
    caseType: text(content.caseType),
    categories: list<string>(content.categories),
    tags,
    resultLine: text(content.resultLine),
    summary: doc.summary,
    cover: {
      src: text(doc.coverImage) || text(content.cover?.src),
      alt: text(content.cover?.alt, doc.title),
      ...(content.cover?.crop ? { crop: content.cover.crop } : {}),
    },
    imageTags: list<string>(content.imageTags),
    heroTags: heroTags.length > 0 ? heroTags : tags,
    gallery: gallery(content.gallery),
  };
}

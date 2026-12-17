import type {
  Project,
  ProjectFact,
  ProjectHighlight,
  ProjectMedia,
  ProjectMetric,
  ProjectTestimonial,
} from "../../types";

export type StoredProject = {
  _id: unknown;
  title: string;
  slug: string;
  summary: string;
  description?: string;
  tech?: string[];
  coverImage?: string | null;
  images?: string[];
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

function media(value: unknown): ProjectMedia[] {
  return list<ProjectMedia>(value).filter(
    (item) => item && typeof item.src === "string" && item.src.length > 0,
  );
}

export function toPublicProject(doc: StoredProject): Project {
  const content = record<Partial<Project>>(doc.content) ?? {};

  const idea = record<Project["idea"]>(content.idea);
  const narrative = record<Project["narrative"]>(content.narrative);
  const launch = record<Project["launch"]>(content.launch);
  const results = record<Project["results"]>(content.results);
  const testimonial = record<ProjectTestimonial>(content.testimonial);

  const tech = list<string>(doc.tech);
  const coverSrc = text(doc.coverImage) || text(content.cover?.src);
  const coverAlt = text(content.cover?.alt, doc.title);
  const workLead = record<ProjectMedia>(content.workLead);
  const fallbackMedia = list<string>(doc.images).map((src) => ({ src, alt: doc.title }));
  const narrativeMedia = media(narrative?.media);
  const launchMedia = media(launch?.media);

  const publishedAt =
    doc.publishedAt instanceof Date
      ? doc.publishedAt.toISOString()
      : text(doc.publishedAt, new Date(0).toISOString());

  const avatar = list<string>(testimonial?.avatar);

  return {
    _id: String(doc._id),
    slug: doc.slug,
    order: typeof doc.order === "number" ? doc.order : 0,
    featured: Boolean(doc.featured),
    publishedAt,

    title: doc.title,
    heroTitle: text(content.heroTitle, doc.title),
    heroAccent: text(content.heroAccent),
    sector: text(content.sector),
    sectorKey: text(content.sectorKey),
    caseType: text(content.caseType),
    categories: list<string>(content.categories),
    tags: list<string>(content.tags).length > 0 ? list<string>(content.tags) : tech,
    resultLine: text(content.resultLine),
    summary: doc.summary,
    cover: { src: coverSrc, alt: coverAlt, ...(content.cover?.crop ? { crop: content.cover.crop } : {}) },
    workLead: workLead?.src ? workLead : undefined,

    heroTags: list<string>(content.heroTags).length > 0 ? list<string>(content.heroTags) : tech,
    facts: list<ProjectFact>(content.facts),
    highlights: list<ProjectHighlight>(content.highlights),

    challenge:
      record<Project["challenge"]>(content.challenge) ?? {
        eyebrow: "01 · Challenge",
        title: "Challenge",
        description: text(doc.description),
      },
    idea: {
      eyebrow: text(idea?.eyebrow, "02 · Idea"),
      quote: text(idea?.quote),
      description: text(idea?.description),
      steps: list<string>(idea?.steps).filter(Boolean),
    },
    narrative: {
      eyebrow: text(narrative?.eyebrow, "03 · Narrative"),
      title: text(narrative?.title, "Narrative"),
      description: text(narrative?.description),
      media: narrativeMedia.length > 0 ? narrativeMedia : fallbackMedia.slice(0, 2),
    },
    launch: {
      eyebrow: text(launch?.eyebrow, "04 · Launch"),
      title: text(launch?.title, "Launch"),
      description: text(launch?.description),
      media: launchMedia.length > 0 ? launchMedia : fallbackMedia.slice(2, 4),
    },
    results: {
      eyebrow: text(results?.eyebrow, "05 · Results"),
      title: text(results?.title, "Results"),
      description: text(results?.description),
      metrics: list<ProjectMetric>(results?.metrics),
    },
    testimonial: {
      quote: text(testimonial?.quote),
      name: text(testimonial?.name),
      role: text(testimonial?.role),
      rating: typeof testimonial?.rating === "number" ? testimonial.rating : 5,
      avatar:
        avatar.length >= 2
          ? [text(avatar[0], "#020c13"), text(avatar[1], "#1b4d7d")]
          : ["#020c13", "#1b4d7d"],
    },
    nextProjectSlug: text(content.nextProjectSlug),
  };
}

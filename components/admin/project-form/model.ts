import { projectCaseTypes, projectCategories, projectSectors } from "@/lib/data/project-filters";
import type { ProjectContent, ProjectInput, ProjectMedia, ProjectRecord } from "@/types";

/** Filter options without the "All …" entry the work page puts first. */
export const sectorOptions = projectSectors.slice(1);
export const caseTypeOptions = projectCaseTypes.slice(1);
export const categoryOptions = projectCategories.slice(1);

/** Limits shared with the API validation in server/routes/admin/projects.ts. */
export const limits = {
  summary: 280,
  tags: 4,
  heroTags: 6,
  facts: 8,
  highlights: 3,
  steps: 6,
  media: 2,
  metrics: 4,
} as const;

export type ProjectFormState = {
  title: string;
  slug: string;
  summary: string;
  featured: boolean;
  order: string;
  publishedAt: string;
  content: ProjectContent;
};

const emptyMedia = (): ProjectMedia => ({ src: "", alt: "" });

export function emptyContent(): ProjectContent {
  return {
    heroTitle: "",
    heroAccent: "",
    sector: "",
    sectorKey: sectorOptions[0],
    caseType: caseTypeOptions[0],
    categories: [],
    tags: [],
    resultLine: "",
    cover: emptyMedia(),
    workLead: emptyMedia(),
    heroTags: [],
    // The labels the case-study design uses; editors fill in the values.
    facts: [
      { label: "Client", value: "" },
      { label: "Industry", value: "" },
      { label: "Market", value: "" },
      { label: "Services", value: "" },
      { label: "Format", value: "" },
    ],
    highlights: [],
    challenge: { eyebrow: "01 · Challenge", title: "The challenge", description: "" },
    idea: { eyebrow: "02 · Idea", quote: "", description: "", steps: [] },
    narrative: { eyebrow: "03 · Narrative", title: "", description: "", media: [] },
    launch: { eyebrow: "04 · Launch", title: "", description: "", media: [] },
    results: { eyebrow: "05 · Results", title: "What changed", description: "", metrics: [] },
    testimonial: { quote: "", name: "", role: "", rating: 5, avatar: ["#020c13", "#1b4d7d"] },
    nextProjectSlug: "",
  };
}

function toLocalInput(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

const str = (value: unknown, fallback = "") => (typeof value === "string" ? value : fallback);
const arr = <T,>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);

function media(value: unknown): ProjectMedia {
  const item = (value ?? {}) as Partial<ProjectMedia>;
  return { src: str(item.src), alt: str(item.alt), ...(item.crop ? { crop: item.crop } : {}) };
}

/** Builds form state from a stored record, filling anything older records lack with defaults. */
export function fromRecord(record?: ProjectRecord): ProjectFormState {
  const base = emptyContent();

  if (!record) {
    return { title: "", slug: "", summary: "", featured: false, order: "0", publishedAt: "", content: base };
  }

  const c = record.content ?? {};
  const cover = media(c.cover);

  return {
    title: record.title,
    slug: record.slug,
    summary: record.summary,
    featured: record.featured,
    order: String(record.order ?? 0),
    publishedAt: toLocalInput(record.publishedAt),
    content: {
      heroTitle: str(c.heroTitle, record.title),
      heroAccent: str(c.heroAccent),
      sector: str(c.sector),
      sectorKey: str(c.sectorKey, base.sectorKey),
      caseType: str(c.caseType, base.caseType),
      categories: arr<string>(c.categories),
      tags: arr<string>(c.tags),
      resultLine: str(c.resultLine),
      cover: { ...cover, src: record.coverImage || cover.src },
      workLead: media(c.workLead),
      heroTags: arr<string>(c.heroTags),
      facts: c.facts ? arr(c.facts) : base.facts,
      highlights: arr(c.highlights),
      challenge: { ...base.challenge, ...c.challenge },
      idea: { ...base.idea, ...c.idea, steps: arr<string>(c.idea?.steps) },
      narrative: { ...base.narrative, ...c.narrative, media: arr<unknown>(c.narrative?.media).map(media) },
      launch: { ...base.launch, ...c.launch, media: arr<unknown>(c.launch?.media).map(media) },
      results: { ...base.results, ...c.results, metrics: arr(c.results?.metrics) },
      testimonial: { ...base.testimonial, ...c.testimonial },
      nextProjectSlug: str(c.nextProjectSlug),
    },
  };
}

const trimMedia = (item: ProjectMedia): ProjectMedia => ({
  src: item.src.trim(),
  alt: item.alt.trim(),
  ...(item.crop ? { crop: item.crop } : {}),
});

const filled = (...values: string[]) => values.some((value) => value.trim() !== "");

/** Form state to API input: trims text and drops list rows the editor left completely empty. */
export function toInput(state: ProjectFormState, slug: string): ProjectInput {
  const c = state.content;
  const order = Number(state.order);

  return {
    title: state.title.trim(),
    slug: slug.trim() || undefined,
    summary: state.summary.trim(),
    featured: state.featured,
    order: Number.isFinite(order) ? order : 0,
    publishedAt: state.publishedAt ? new Date(state.publishedAt).toISOString() : undefined,
    content: {
      heroTitle: c.heroTitle.trim(),
      heroAccent: c.heroAccent.trim(),
      sector: c.sector.trim(),
      sectorKey: c.sectorKey,
      caseType: c.caseType,
      categories: c.categories,
      tags: c.tags,
      resultLine: c.resultLine.trim(),
      cover: trimMedia(c.cover),
      workLead: c.workLead ? trimMedia(c.workLead) : undefined,
      heroTags: c.heroTags,
      facts: c.facts
        // New projects start with the design's labels; a label with no value is an unused row.
        .filter((fact) => fact.value.trim() !== "")
        .map((fact) => ({ label: fact.label.trim(), value: fact.value.trim() })),
      highlights: c.highlights
        .filter((item) => filled(item.value, item.caption))
        .map((item) => ({ value: item.value.trim(), caption: item.caption.trim() })),
      challenge: {
        eyebrow: c.challenge.eyebrow.trim(),
        title: c.challenge.title.trim(),
        description: c.challenge.description.trim(),
      },
      idea: {
        eyebrow: c.idea.eyebrow.trim(),
        quote: c.idea.quote.trim(),
        description: c.idea.description.trim(),
        steps: c.idea.steps.map((step) => step.trim()).filter(Boolean),
      },
      narrative: {
        eyebrow: c.narrative.eyebrow.trim(),
        title: c.narrative.title.trim(),
        description: c.narrative.description.trim(),
        media: c.narrative.media.filter((item) => item.src.trim()).map(trimMedia),
      },
      launch: {
        eyebrow: c.launch.eyebrow.trim(),
        title: c.launch.title.trim(),
        description: c.launch.description.trim(),
        media: c.launch.media.filter((item) => item.src.trim()).map(trimMedia),
      },
      results: {
        eyebrow: c.results.eyebrow.trim(),
        title: c.results.title.trim(),
        description: c.results.description.trim(),
        metrics: c.results.metrics
          .filter((metric) => filled(metric.title, metric.caption))
          .map((metric) => ({ title: metric.title.trim(), caption: metric.caption.trim() })),
      },
      testimonial: {
        quote: c.testimonial.quote.trim(),
        name: c.testimonial.name.trim(),
        role: c.testimonial.role.trim(),
        rating: c.testimonial.rating,
        avatar: c.testimonial.avatar,
      },
      nextProjectSlug: c.nextProjectSlug,
    },
  };
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ProjectFormState): string | null {
  const c = state.content;
  if (!state.title.trim()) return "Add a title.";
  if (!state.summary.trim()) return "Add a summary for the work card and hero.";
  if (!c.heroTitle.trim()) return "Add a hero title.";
  if (!c.sector.trim()) return "Add the sector label, e.g. “Large-model company”.";
  if (c.categories.length === 0) return "Pick at least one service category, or the project won't appear under any filter.";
  if (!c.cover.src.trim()) return "Add a cover image.";
  return null;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

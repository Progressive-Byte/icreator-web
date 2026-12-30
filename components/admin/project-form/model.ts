import type {
  ProjectContent,
  ProjectFilterOption,
  ProjectFilters,
  ProjectGalleryImage,
  ProjectInput,
  ProjectMedia,
  ProjectRecord,
} from "@/types";

/** Choices of a filter, plus the stored one when it was removed from the list since. */
export function selectOptions(options: ProjectFilterOption[], current: string) {
  const list = options.map(({ id, label }) => ({ value: id, label }));
  return !current || list.some(({ value }) => value === current)
    ? list
    : [...list, { value: current, label: `${current} (removed)` }];
}

/** Limits shared with the API validation in server/routes/admin/projects.ts. */
export const limits = {
  summary: 280,
  tags: 4,
  heroTags: 6,
  imageTags: 4,
  gallery: 60,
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

export function emptyContent(filters: ProjectFilters): ProjectContent {
  return {
    heroTitle: "",
    heroAccent: "",
    sector: "",
    sectorKey: filters.sectors[0].id,
    caseType: filters.caseTypes[0].id,
    categories: [],
    tags: [],
    resultLine: "",
    cover: emptyMedia(),
    imageTags: [],
    heroTags: [],
    gallery: [],
  };
}

const str = (value: unknown, fallback = "") => (typeof value === "string" ? value : fallback);
const arr = <T,>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);

function media(value: unknown): ProjectMedia {
  const item = (value ?? {}) as Partial<ProjectMedia>;
  return { src: str(item.src), alt: str(item.alt), ...(item.crop ? { crop: item.crop } : {}) };
}

/** Builds form state from a stored record, filling anything older records lack with defaults. */
export function fromRecord(filters: ProjectFilters, record?: ProjectRecord): ProjectFormState {
  const base = emptyContent(filters);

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
    publishedAt: str(record.publishedAt),
    content: {
      heroTitle: str(c.heroTitle, record.title),
      heroAccent: str(c.heroAccent),
      sector: str(c.sector),
      sectorKey: str(c.sectorKey, base.sectorKey),
      caseType: str(c.caseType, base.caseType),
      categories: arr<string>(c.categories).filter((id) =>
        filters.workCategories.some((option) => option.id === id),
      ),
      tags: arr<string>(c.tags),
      resultLine: str(c.resultLine),
      cover: { ...cover, src: record.coverImage || cover.src },
      imageTags: arr<string>(c.imageTags),
      heroTags: arr<string>(c.heroTags),
      gallery: arr<ProjectGalleryImage>(c.gallery),
    },
  };
}

const trimMedia = (item: ProjectMedia): ProjectMedia => ({
  src: item.src.trim(),
  alt: item.alt.trim(),
  ...(item.crop ? { crop: item.crop } : {}),
});

/** The service a project is listed under when none is picked. */
const categoryForCaseType: Record<string, string> = {
  "Brand programme": "Brand strategy",
  "Launch event": "Events",
  "PR & whitepaper": "PR & reputation",
  "Visual & motion": "Visual & motion",
  "Growth co-creation": "Co-creation",
};

/** Form state to API input: trims text and fills in what "More options" leaves empty. */
export function toInput(
  state: ProjectFormState,
  slug: string,
  filters: ProjectFilters,
): ProjectInput {
  const c = state.content;
  const order = Number(state.order);
  const usualCategory =
    filters.workCategories.find(({ id }) => id === categoryForCaseType[c.caseType]) ??
    filters.workCategories[0];

  return {
    title: state.title.trim(),
    slug: slug.trim() || undefined,
    summary: state.summary.trim(),
    featured: state.featured,
    order: Number.isFinite(order) ? order : 0,
    publishedAt: state.publishedAt || undefined,
    content: {
      heroTitle: c.heroTitle.trim() || state.title.trim().slice(0, 120),
      heroAccent: c.heroAccent.trim(),
      sector: c.sector.trim(),
      sectorKey: c.sectorKey,
      caseType: c.caseType,
      categories: c.categories.length > 0 ? c.categories : [usualCategory.id],
      tags: c.tags.length > 0 ? c.tags : c.heroTags.slice(0, limits.tags),
      resultLine: c.resultLine.trim(),
      cover: trimMedia(c.cover.src.trim() || !c.gallery[0] ? c.cover : { src: c.gallery[0].src, alt: c.gallery[0].alt }),
      imageTags: c.imageTags,
      heroTags: c.heroTags,
      gallery: c.gallery.map((item) => ({ ...item, alt: item.alt.trim() })),
    },
  };
}

/** Checks the API would reject anyway, caught before the round trip with friendlier wording. */
export function validate(state: ProjectFormState): string | null {
  if (!state.title.trim()) return "Add the project name.";
  if (!state.summary.trim()) return "Add a summary.";
  if (!state.content.sector.trim()) return "Add the client type, e.g. “AI company”.";
  if (state.content.gallery.length === 0 && !state.content.cover.src.trim()) {
    return "Add at least one image.";
  }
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

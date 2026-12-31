import { slugify } from "@/components/admin/project-form/model";
import { isFinished } from "@/lib/content/posts";
import { localeInfo, locales, type Locale } from "@/lib/i18n/config";
import type { PostBlock, PostInput, PostRecord, PostStatus, PostVersion } from "@/types";

export type ArticleFormState = {
  slug: string;
  coverImage: string;
  showCover: boolean;
  status: PostStatus;
  /** The day only: "2026-12-29". */
  date: string;
  versions: Record<Locale, PostVersion>;
};

const pad = (value: number) => String(value).padStart(2, "0");

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const emptyVersion = (): PostVersion => ({
  title: "",
  excerpt: "",
  blocks: [{ type: "text", text: "" }],
});

export function fromRecord(record?: PostRecord): ArticleFormState {
  return {
    slug: record?.slug ?? "",
    coverImage: record?.coverImage ?? "",
    showCover: record?.showCover ?? true,
    status: record?.status ?? "draft",
    date: record?.publishedAt.slice(0, 10) ?? today(),
    versions: Object.fromEntries(
      locales.map((locale) => [locale, record?.versions[locale] ?? emptyVersion()]),
    ) as Record<Locale, PostVersion>,
  };
}

const isFilled = (block: PostBlock) =>
  Boolean(block.type === "image" ? block.src.trim() : block.text.trim());

function trimBlock(block: PostBlock): PostBlock {
  return block.type === "image"
    ? { ...block, src: block.src.trim(), alt: block.alt.trim() }
    : { ...block, text: block.text.trim() };
}

/** Empty blocks are dropped, and so are languages without a word in them. */
function toVersion({ title, excerpt, blocks }: PostVersion): PostVersion | null {
  const version = {
    title: title.trim(),
    excerpt: excerpt.trim(),
    blocks: blocks.filter(isFilled).map(trimBlock),
  };
  return version.title || version.excerpt || version.blocks.length > 0 ? version : null;
}

export function toVersions(state: ArticleFormState): PostInput["versions"] {
  return Object.fromEntries(
    locales.flatMap((locale) => {
      const version = toVersion(state.versions[locale]);
      return version ? [[locale, version]] : [];
    }),
  );
}

export const titleOf = ({ versions }: ArticleFormState) =>
  locales.map((locale) => versions[locale].title.trim()).find(Boolean) ?? "";

/** Only an English title makes a readable address; without one the server picks "article-…". */
export const suggestSlug = ({ versions }: ArticleFormState) => slugify(versions.en.title);

export function toInput(state: ArticleFormState, slug: string): PostInput {
  return {
    ...(slug.trim() ? { slug: slug.trim() } : {}),
    coverImage: state.coverImage.trim(),
    showCover: state.showCover,
    status: state.status,
    publishedAt: `${state.date}T00:00:00.000Z`,
    versions: toVersions(state),
  };
}

/** Drafts only need a title. Everything else is checked when the article goes on the site. */
export function validate(state: ArticleFormState): string | null {
  if (!titleOf(state)) return "Add a title in one of the languages.";
  if (!state.date) return "Choose a date.";
  if (state.status === "draft") return null;

  if (!state.coverImage.trim()) return "Add a cover picture before publishing.";
  const versions = toVersions(state);
  for (const locale of locales) {
    const version = versions[locale];
    if (version && !isFinished(version)) {
      const missing = version.title ? "text" : "a title";
      return `${localeInfo[locale].name}: add ${missing}, or clear this language before publishing.`;
    }
  }
  return null;
}

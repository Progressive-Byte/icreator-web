import { isFinished, normalizeVersions } from "../../lib/content/posts";
import { locales } from "../../lib/i18n/config";
import type { Post, PostRecord, PostSummary } from "../../types";
import type { PostDocument } from "../models/Post";

type StoredPost = Partial<PostDocument> & {
  _id: unknown;
  createdAt?: Date;
  updatedAt?: Date;
};

const iso = (value?: Date | null) => (value ? new Date(value) : new Date(0)).toISOString();

const toBase = (doc: StoredPost) => ({
  _id: String(doc._id),
  slug: doc.slug ?? "",
  coverImage: doc.coverImage ?? "",
  showCover: doc.showCover ?? true,
  publishedAt: iso(doc.publishedAt),
  updatedAt: iso(doc.updatedAt),
});

export function toPostRecord(doc: StoredPost): PostRecord {
  return {
    ...toBase(doc),
    title: doc.title ?? "",
    status: doc.status ?? "draft",
    versions: normalizeVersions(doc.versions),
  };
}

const finishedLocales = (versions: Post["versions"]) =>
  locales.filter((locale) => isFinished(versions[locale]));

/** What visitors may read: languages that are still being written stay in the admin. */
export function toPost(doc: StoredPost): Post {
  const versions = normalizeVersions(doc.versions);
  return {
    ...toBase(doc),
    versions: Object.fromEntries(
      finishedLocales(versions).map((locale) => [locale, versions[locale]]),
    ),
  };
}

export function toPostSummary(doc: StoredPost): PostSummary {
  const { versions, ...post } = toPost(doc);
  return {
    ...post,
    versions: Object.fromEntries(
      Object.entries(versions).map(([locale, { title, excerpt }]) => [locale, { title, excerpt }]),
    ),
  };
}

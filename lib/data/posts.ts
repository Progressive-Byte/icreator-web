import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { ApiError, getPost, getPosts, isApiUnavailable } from "@/lib/api";
import { describePost, formatPostDate, pickVersion } from "@/lib/content/posts";
import { localeInfo, type Locale } from "@/lib/i18n/config";
import type { Post, PostBlock, PostSummary } from "@/types";

/** Published articles, newest first. Without the API there are none to show. */
export async function getAllPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  try {
    return await getPosts();
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; showing no articles.");
    } else {
      console.error("Failed to load the articles from the API.", error);
    }
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  try {
    return await getPost(slug);
  } catch (error) {
    // A 404 is an answer. Any other failure is not remembered as "this article does not exist".
    if ((error instanceof ApiError && error.status === 404) || isApiUnavailable(error)) return null;
    throw error;
  }
}

export type PostCard = {
  slug: string;
  title: string;
  coverImage: string;
  publishedAt: string;
  date: string;
  /** Set when the article is not written in the language of the page. */
  lang?: string;
};

const langOf = (written: Locale, page: Locale) =>
  written === page ? undefined : localeInfo[written].html;

export function toPostCards(posts: PostSummary[], locale: Locale): PostCard[] {
  return posts.flatMap(({ slug, coverImage, publishedAt, versions }) => {
    const picked = pickVersion(versions, locale);
    if (!picked) return [];
    return [
      {
        slug,
        title: picked.version.title,
        coverImage,
        publishedAt,
        date: formatPostDate(publishedAt, locale),
        lang: langOf(picked.locale, locale),
      },
    ];
  });
}

export type PostPage = PostCard & {
  description: string;
  excerpt: string;
  blocks: PostBlock[];
  showCover: boolean;
};

export function toPostPage(post: Post | null, locale: Locale): PostPage | null {
  const picked = post && pickVersion(post.versions, locale);
  if (!picked) return null;
  const { title, excerpt, blocks } = picked.version;
  return {
    slug: post.slug,
    title,
    excerpt,
    blocks,
    description: describePost(picked.version),
    coverImage: post.coverImage,
    // Missing while the API is older than the site.
    showCover: post.showCover ?? true,
    publishedAt: post.publishedAt,
    date: formatPostDate(post.publishedAt, locale),
    lang: langOf(picked.locale, locale),
  };
}

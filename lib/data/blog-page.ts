import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getBlogPage, isApiUnavailable } from "@/lib/api";
import { normalizeBlogPageContent } from "@/lib/content/blog-page-content";
import type { BlogPageContent } from "@/types";

/**
 * The text around the articles on /blog, cached like the other page content. Falls back to
 * the bundled defaults when the API is unreachable.
 */
export async function getBlogPageContent(): Promise<BlogPageContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog-page");

  try {
    return normalizeBlogPageContent(await getBlogPage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default blog page content.");
    } else {
      console.error("Failed to load the blog page from the API; using defaults.", error);
    }

    return normalizeBlogPageContent(undefined);
  }
}

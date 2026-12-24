import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getHomepage, isApiUnavailable } from "@/lib/api";
import { normalizeHomepageContent } from "@/lib/content/homepage";
import type { HomepageContent } from "@/types";

/**
 * Homepage content is cached ("use cache") like projects, and falls back to the bundled defaults
 * when the API is unreachable so the homepage still renders during builds and outages.
 */
export async function getHomepageContent(): Promise<HomepageContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("homepage");

  try {
    return normalizeHomepageContent(await getHomepage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default homepage content.");
    } else {
      console.error("Failed to load homepage content from the API; using defaults.", error);
    }

    return normalizeHomepageContent(undefined);
  }
}

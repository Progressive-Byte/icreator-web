import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getVideosPage, isApiUnavailable } from "@/lib/api";
import { normalizeVideosPageContent } from "@/lib/content/videos-page-content";
import type { VideosPageContent } from "@/types";

/**
 * The texts and videos of /videos, cached like the other page content. Falls back to
 * the bundled defaults when the API is unreachable.
 */
export async function getVideosPageContent(): Promise<VideosPageContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("videos-page");

  try {
    return normalizeVideosPageContent(await getVideosPage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default videos page content.");
    } else {
      console.error("Failed to load the videos page from the API; using defaults.", error);
    }

    return normalizeVideosPageContent(undefined);
  }
}

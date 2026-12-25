import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getShowcases, isApiUnavailable } from "@/lib/api";
import { normalizeShowcasesContent } from "@/lib/content/showcases-content";
import type { ShowcasesContent } from "@/types";

/**
 * The hero text of the Showcases page (/work), cached like the other page content. Falls back to
 * the bundled defaults when the API is unreachable.
 */
export async function getShowcasesContent(): Promise<ShowcasesContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("showcases");

  try {
    return normalizeShowcasesContent(await getShowcases());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default showcases content.");
    } else {
      console.error("Failed to load showcases content from the API; using defaults.", error);
    }

    return normalizeShowcasesContent(undefined);
  }
}

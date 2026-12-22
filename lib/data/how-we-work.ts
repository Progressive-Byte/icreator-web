import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getHowWeWorkPage, isApiUnavailable } from "@/lib/api";
import { normalizeHowWeWorkContent } from "@/lib/content/how-we-work-content";
import type { HowWeWorkContent } from "@/types";

/**
 * How We Work content is cached ("use cache") like the homepage, and falls back to the bundled
 * defaults when the API is unreachable.
 */
export async function getHowWeWorkContent(): Promise<HowWeWorkContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("how-we-work");

  try {
    return normalizeHowWeWorkContent(await getHowWeWorkPage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default How We Work content.");
    } else {
      console.error("Failed to load How We Work content from the API; using defaults.", error);
    }

    return normalizeHowWeWorkContent(undefined);
  }
}

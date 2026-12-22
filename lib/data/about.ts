import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getAboutPage, isApiUnavailable } from "@/lib/api";
import { normalizeAboutContent } from "@/lib/content/about-content";
import type { AboutContent } from "@/types";

/**
 * About page content is cached ("use cache") like the homepage, and falls back to the bundled
 * defaults when the API is unreachable.
 */
export async function getAboutContent(): Promise<AboutContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("about");

  try {
    return normalizeAboutContent(await getAboutPage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default About page content.");
    } else {
      console.error("Failed to load About page content from the API; using defaults.", error);
    }

    return normalizeAboutContent(undefined);
  }
}

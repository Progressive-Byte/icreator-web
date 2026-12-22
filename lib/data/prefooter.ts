import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getPrefooter, isApiUnavailable } from "@/lib/api";
import { normalizePrefooterContent } from "@/lib/content/prefooter-content";
import type { PrefooterContent } from "@/types";

/**
 * Prefooter content (the decorative mask logo and its opacity) is cached like the other page
 * content and falls back to the bundled defaults when the API is unreachable.
 */
export async function getPrefooterContent(): Promise<PrefooterContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("prefooter");

  try {
    return normalizePrefooterContent(await getPrefooter());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default prefooter content.");
    } else {
      console.error("Failed to load prefooter content from the API; using defaults.", error);
    }

    return normalizePrefooterContent(undefined);
  }
}

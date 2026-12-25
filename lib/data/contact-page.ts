import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getContactPage, isApiUnavailable } from "@/lib/api";
import { normalizeContactPageContent } from "@/lib/content/contact-page-content";
import type { ContactPageContent } from "@/types";

/**
 * Everything on /contact except the offices, cached like the other page content.
 * Falls back to the bundled defaults when the API is unreachable.
 */
export async function getContactPageContent(): Promise<ContactPageContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("contact-page");

  try {
    return normalizeContactPageContent(await getContactPage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default contact page content.");
    } else {
      console.error("Failed to load contact page content from the API; using defaults.", error);
    }

    return normalizeContactPageContent(undefined);
  }
}

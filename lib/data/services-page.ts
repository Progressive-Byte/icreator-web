import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getServicesPage, isApiUnavailable } from "@/lib/api";
import { normalizeServicesPageContent } from "@/lib/content/services-page-content";
import type { ServicesPageContent } from "@/types";

/**
 * Everything on /services except the services themselves, cached like the other page content.
 * Falls back to the bundled defaults when the API is unreachable.
 */
export async function getServicesPageContent(): Promise<ServicesPageContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services-page");

  try {
    return normalizeServicesPageContent(await getServicesPage());
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the default services page content.");
    } else {
      console.error("Failed to load services page content from the API; using defaults.", error);
    }

    return normalizeServicesPageContent(undefined);
  }
}

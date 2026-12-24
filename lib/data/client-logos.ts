import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getClientLogosPage, isApiUnavailable } from "@/lib/api";
import { normalizeClientLogos } from "@/lib/content/client-logos";
import type { ClientLogo } from "@/types";

/** Partner logos of the homepage and About, cached and with the bundled logos as a fallback. */
export async function getClientLogos(): Promise<ClientLogo[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("client-logos");

  try {
    return normalizeClientLogos(await getClientLogosPage()).logos;
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the bundled partner logos.");
    } else {
      console.error("Failed to load partner logos from the API; using the bundled ones.", error);
    }

    return normalizeClientLogos(undefined).logos;
  }
}

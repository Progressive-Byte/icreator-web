import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getTranslations, isApiUnavailable } from "@/lib/api";
import type { ChineseLocale } from "@/lib/i18n/config";
import type { TranslationEntry } from "@/types";

/** Chinese texts changed in the admin. Without them the texts that come with the site are used. */
export async function getTranslationOverrides(locale: ChineseLocale): Promise<TranslationEntry[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("translations");

  try {
    const entries: unknown = await getTranslations(locale);
    return Array.isArray(entries)
      ? entries.filter(
          (entry): entry is TranslationEntry =>
            typeof entry?.source === "string" && typeof entry?.text === "string",
        )
      : [];
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the bundled Chinese texts.");
    } else {
      console.error("Failed to load the edited Chinese texts; using the bundled ones.", error);
    }
    return [];
  }
}

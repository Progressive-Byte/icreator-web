"use server";

import { updateTag } from "next/cache";

/** Expires the cached Chinese texts so published edits show on the next visit. */
export async function refreshTranslations() {
  updateTag("translations");
}

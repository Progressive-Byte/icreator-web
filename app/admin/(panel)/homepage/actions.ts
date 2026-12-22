"use server";

import { updateTag } from "next/cache";

/** Expires the cached homepage content so published edits show on the next visit. */
export async function refreshHomepage() {
  updateTag("homepage");
}

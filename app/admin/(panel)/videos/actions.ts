"use server";

import { updateTag } from "next/cache";

/** Expires the cached Video page so edits show on the next visit. */
export async function refreshVideosPage() {
  updateTag("videos-page");
}

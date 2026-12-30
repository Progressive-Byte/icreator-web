"use server";

import { updateTag } from "next/cache";

/** Expires the cached articles so edits show on the next visit. */
export async function refreshArticles() {
  updateTag("posts");
}

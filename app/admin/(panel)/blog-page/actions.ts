"use server";

import { updateTag } from "next/cache";

/** Expires the cached text of the Blog page so edits show on the next visit. */
export async function refreshBlogPage() {
  updateTag("blog-page");
}

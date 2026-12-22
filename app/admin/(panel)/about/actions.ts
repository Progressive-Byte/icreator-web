"use server";

import { updateTag } from "next/cache";

/** Expires the cached About page content so published edits show on the next visit. */
export async function refreshAbout() {
  updateTag("about");
}

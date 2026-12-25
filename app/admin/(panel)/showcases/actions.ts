"use server";

import { updateTag } from "next/cache";

/** Expires the cached showcases content so published edits show on the next visit. */
export async function refreshShowcases() {
  updateTag("showcases");
}

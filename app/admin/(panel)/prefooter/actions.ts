"use server";

import { updateTag } from "next/cache";

/** Expires the cached prefooter content so published edits show on the next visit. */
export async function refreshPrefooter() {
  updateTag("prefooter");
}

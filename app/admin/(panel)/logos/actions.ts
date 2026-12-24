"use server";

import { updateTag } from "next/cache";

/** Expires the cached partner logos so published edits show on the next visit. */
export async function refreshLogos() {
  updateTag("client-logos");
}

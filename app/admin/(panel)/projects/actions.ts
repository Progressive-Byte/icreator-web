"use server";

import { updateTag } from "next/cache";

/** Expires cached projects so edits show on the next visit. */
export async function refreshProjects() {
  updateTag("projects");
}

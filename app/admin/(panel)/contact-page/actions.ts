"use server";

import { updateTag } from "next/cache";

/** Expires the cached contact page content so published edits show on the next visit. */
export async function refreshContactPage() {
  updateTag("contact-page");
}

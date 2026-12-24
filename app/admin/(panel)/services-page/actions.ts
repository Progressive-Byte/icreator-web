"use server";

import { updateTag } from "next/cache";

/** Expires the cached services page content so published edits show on the next visit. */
export async function refreshServicesPage() {
  updateTag("services-page");
}

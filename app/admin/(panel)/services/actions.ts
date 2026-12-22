"use server";

import { updateTag } from "next/cache";

/** Expires cached services content (and the homepage that shows the service cards). */
export async function refreshServices() {
  updateTag("services");
  updateTag("homepage");
}

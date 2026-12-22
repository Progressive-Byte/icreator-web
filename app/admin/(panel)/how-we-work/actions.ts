"use server";

import { updateTag } from "next/cache";

/** Expires the cached How We Work page content. */
export async function refreshHowWeWork() {
  updateTag("how-we-work");
}

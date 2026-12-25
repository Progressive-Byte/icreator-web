import "server-only";

import type { Metadata } from "next";
import { createMetadata, type MetadataOptions } from "@/lib/seo";
import { localeInfo, locales, localizeHref } from "./config";
import { getLocale, getT } from "./server";

/** Page metadata in the language of the page, linked to the same page in the other languages. */
export async function createLocalizedMetadata({
  title,
  description,
  path = "/",
  ...options
}: MetadataOptions = {}): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getT()]);

  return createMetadata({
    ...options,
    title: title && t(title),
    description: description && t(description),
    path: localizeHref(path, locale),
    translate: t,
    locale: localeInfo[locale].og,
    languages: {
      ...Object.fromEntries(
        locales.map((item) => [localeInfo[item].html, localizeHref(path, item)]),
      ),
      "x-default": path,
    },
  });
}

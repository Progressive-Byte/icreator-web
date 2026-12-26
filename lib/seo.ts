import type { Metadata } from "next";

export const siteConfig = {
  name: "iCreator",
  title: "iCreator — Sci-tech brand growth partner",
  description:
    "Brand strategy, identity, PR, events, content and growth for sci-tech companies in Hong Kong and Mainland China.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  email: "iCreatorBrand@gmail.com",
};

export type MetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

/** The language settings of a page; see lib/i18n/metadata.ts. */
type LocaleOptions = {
  locale?: string;
  languages?: Record<string, string>;
  translate?: (text: string) => string;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
  locale = siteConfig.locale,
  languages,
  translate = (text) => text,
}: MetadataOptions & LocaleOptions = {}): Metadata {
  const resolvedTitle = title ? `${title} — ${siteConfig.name}` : translate(siteConfig.title);
  const resolvedDescription = description ?? translate(siteConfig.description);
  // A string on purpose: Next.js swaps the path of a URL object for the internal one (/en/about).
  const url = new URL(path, siteConfig.url).href;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: siteConfig.name,
      locale,
      images: image ? [{ url: image, alt: resolvedTitle }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: image ? [image] : undefined,
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

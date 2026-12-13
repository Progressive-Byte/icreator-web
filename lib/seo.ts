import type { Metadata } from "next";

export const siteConfig = {
  name: "ICreator",
  title: "ICreator — Full-stack developer & motion designer",
  description:
    "Portfolio of ICreator, a full-stack developer crafting fast, accessible, motion-led web experiences with Next.js, Node, and MongoDB.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com",
};

type MetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}: MetadataOptions = {}): Metadata {
  const resolvedTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.title;
  const resolvedDescription = description ?? siteConfig.description;
  const url = new URL(path, siteConfig.url);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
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

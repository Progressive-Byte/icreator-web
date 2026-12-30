import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/data/posts";
import { getServiceEntries } from "@/lib/data/services";
import { localeInfo, locales, localizeHref } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts] = await Promise.all([getServiceEntries(), getAllPosts()]);
  const url = (path: string, locale: (typeof locales)[number]) =>
    `${siteConfig.url}${localizeHref(path, locale)}`.replace(/\/$/, "");

  /** The page once per language, each listing its translations. */
  const page = (
    path: string,
    priority: number,
    changeFrequency: "monthly" | "yearly" = "monthly",
  ): MetadataRoute.Sitemap =>
    locales.map((locale) => ({
      url: url(path, locale),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((item) => [localeInfo[item].html, url(path, item)]),
        ),
      },
    }));

  return [
    ...page("/", 1),
    ...page("/work", 0.9),
    ...page("/services", 0.8),
    ...services
      .filter((service) => service.href === `/services/${service.id}`)
      .flatMap((service) => page(service.href, 0.7)),
    ...page("/videos", 0.8),
    ...page("/blog", 0.8),
    ...posts.flatMap((post) => page(`/blog/${post.slug}`, 0.6)),
    ...page("/how-we-work", 0.7),
    ...page("/about", 0.7),
    ...page("/contact", 0.8),
    ...page("/privacy", 0.2, "yearly"),
  ];
}

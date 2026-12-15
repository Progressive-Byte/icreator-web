import type { MetadataRoute } from "next";
import { services } from "@/lib/content/services";
import { siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: "monthly" | "yearly" = "monthly",
  ): MetadataRoute.Sitemap[number] => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency,
    priority,
  });

  return [
    page("", 1),
    page("/work", 0.9),
    page("/services", 0.8),
    ...services.map((service) => page(`/services/${service.id}`, 0.7)),
    page("/how-we-work", 0.7),
    page("/about", 0.7),
    page("/contact", 0.8),
    page("/privacy", 0.2, "yearly"),
  ];
}

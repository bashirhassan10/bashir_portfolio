import type { MetadataRoute } from "next";
import { projects, profile } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.site, changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ slug }) => ({
      url: `${profile.site}/work/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

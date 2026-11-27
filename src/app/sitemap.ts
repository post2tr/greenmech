import { MetadataRoute } from "next";
import { CAPABILITIES, LAST_UPDATED, SITE_URL } from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...CAPABILITIES.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}

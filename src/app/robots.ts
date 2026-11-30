import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/config/site";

/**
 * Next.js App Router robots.txt generation
 * Allows crawling of all public marketing pages while disallowing Studio and internal API routes.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio/", "/api/", "/draft-mode/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

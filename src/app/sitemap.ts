import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/config/site";
import { SERVICE_DETAIL_SLUGS } from "@/data/servicesDetails";
import { sanityFetch } from "@/sanity/lib/fetch";

/**
 * Next.js App Router sitemap.xml generation
 * Lists all active public pages and dynamic service routes.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const lastModified = new Date();

  const staticRouteConfigs: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/work", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const mainPages: MetadataRoute.Sitemap = staticRouteConfigs.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const sanityServices = await sanityFetch<Array<{ slug?: string; _updatedAt?: string }>>({
    query: `*[_type == "serviceItem" && defined(slug.current)]{ "slug": slug.current, "_updatedAt": _updatedAt }`,
    fallback: [],
    tags: ["serviceItem"],
  });

  const serviceUpdatedAtMap = new Map<string, Date>();
  for (const item of sanityServices) {
    if (item.slug && item._updatedAt) {
      serviceUpdatedAtMap.set(item.slug, new Date(item._updatedAt));
    }
  }

  const allServiceSlugs = Array.from(
    new Set([
      ...SERVICE_DETAIL_SLUGS,
      ...sanityServices.map((s) => s.slug).filter((s): s is string => Boolean(s)),
    ])
  );

  const servicePages: MetadataRoute.Sitemap = allServiceSlugs.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: serviceUpdatedAtMap.get(slug) || lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...mainPages, ...servicePages];
}

import type { MetadataRoute } from "next";
import { getAllCases } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "projetos/", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "sobre/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "contato/", priority: 0.7, changeFrequency: "monthly" as const },
  ].map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const caseRoutes = getAllCases().map((item) => ({
    url: `${base}projetos/${item.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...caseRoutes];
}

import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllProducts, getRanges, productHref, rangeHref } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: url("/tyres"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/wheels"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const rangePages = getRanges("tyre").map((r) => ({
    url: url(rangeHref(r)),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const productPages = getAllProducts().map((p) => ({
    url: url(productHref(p)),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...pages, ...rangePages, ...productPages];
}

import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMetaInput = {
  /** Page title (the layout template appends "| BANFF Tyres"). */
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string; width?: number; height?: number };
};

/**
 * Next.js replaces (not merges) a parent's `openGraph` / `twitter` objects,
 * so every page builds its social metadata here to keep the site defaults.
 */
export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const img = image ?? site.ogImage;
  const images = [
    {
      url: img.src,
      alt: img.alt,
      ...(img.width && img.height ? { width: img.width, height: img.height } : {}),
    },
  ];
  const fullTitle = `${title} | ${site.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_AU",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [img.src],
    },
  };
}

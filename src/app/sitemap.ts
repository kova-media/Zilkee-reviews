import type { MetadataRoute } from "next";

import { company } from "@content/company";
import { allReviews } from "@/lib/reviews";
import { videos } from "@/lib/videos";

/**
 * Placeholder detail pages are excluded. They are reachable and clearly
 * labelled for anyone evaluating the build, but there is no reason to
 * invite a crawler to index a page that says "sample content".
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, company.url).toString();
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/reviews"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/videos"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/privacy"), changeFrequency: "yearly", priority: 0.3 },
    { url: url("/terms"), changeFrequency: "yearly", priority: 0.3 },
    { url: url("/accessibility"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticRoutes: MetadataRoute.Sitemap = pages.map((entry) => ({
    ...entry,
    lastModified,
  }));

  const reviewRoutes: MetadataRoute.Sitemap = allReviews.map((review) => ({
      url: url(`/reviews/${review.slug}`),
      lastModified: new Date(review.date),
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  const videoRoutes: MetadataRoute.Sitemap = videos.map((video) => ({
      url: url(`/videos/${video.slug}`),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  return [...staticRoutes, ...reviewRoutes, ...videoRoutes];
}

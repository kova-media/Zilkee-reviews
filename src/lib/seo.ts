import type { Metadata } from "next";

import { company } from "@content/company";
import { seo } from "@content/seo";
import type { PageSeo } from "@content/types";
import { interpolate, type TokenValues } from "@/lib/interpolate";

/**
 * Turns a `PageSeo` content record into Next's `Metadata`.
 *
 * Every page's title, description, canonical and Open Graph text is
 * authored in `content/seo.ts`; this is the only place that knows how to
 * shape them for the framework.
 */
export function pageMetadata(page: PageSeo, values?: TokenValues): Metadata {
  const title = interpolate(page.title, values);
  const description = interpolate(page.description, values);

  return {
    title,
    description,
    alternates: { canonical: page.path },
    openGraph: {
      type: page.ogType ?? "website",
      url: page.path,
      title,
      description,
    },
    // `card` is repeated on every page deliberately: a page-level
    // `twitter` object replaces the one from the root layout rather than
    // merging with it, so omitting it silently downgrades the share card
    // to the small `summary` form.
    twitter: { card: "summary_large_image", title, description },
  };
}

/**
 * Metadata for pages generated from data (review and video details),
 * where the title and description are built from templates.
 */
export function dynamicPageMetadata({
  path,
  title,
  description,
  indexable,
  ogType = "website",
  publishedTime,
}: {
  path: string;
  title: string;
  description: string;
  /** Placeholder detail pages are reachable but not indexed. */
  indexable: boolean;
  ogType?: "website" | "article" | "video.other";
  publishedTime?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: indexable ? undefined : { index: false, follow: true },
    openGraph: {
      type: ogType,
      url: path,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export { company, seo };

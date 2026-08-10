import type { Provenance } from "./types";

/**
 * Shared microcopy: strings that belong to a reusable primitive rather
 * than to any one page. Kept together so a change to, say, the word
 * "Placeholder" happens once.
 */

/** Provenance markers. The visible half of the content-integrity rule. */
export const provenanceCopy: Record<
  Exclude<Provenance, "supplied">,
  { label: string; description: string }
> = {
  placeholder: {
    label: "Placeholder",
    description:
      "Sample content. Not a real customer, review, photograph or figure.",
  },
  unverified: {
    label: "Unverified",
    description:
      "A real claim that has not been substantiated, or one contradicted elsewhere in Zilkee's published policies.",
  },
};

/** Metric cards. */
export const metricCardCopy = {
  noValue: "Not yet published",
} as const;

/** The 404 page. */
export const notFound = {
  code: "404",
  title: "This page isn’t here",
  lede: "The link may be out of date, or the page may have moved. The review archive is the best place to start.",
  primaryCta: { label: "Browse reviews", href: "/reviews" },
  secondaryCta: { label: "Back to the homepage", href: "/" },
} as const;

/** Breadcrumb trail labels reused across pages. */
export const breadcrumbs = {
  home: "Home",
  reviews: "Reviews",
  videos: "Videos",
} as const;

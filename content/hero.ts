import type { CtaLink, ImageAsset } from "./types";

/**
 * Homepage hero.
 *
 * States what the site is and the one number that matters, then gets out
 * of the way. No urgency, no discount, no countdown — the job is to
 * establish what this page is, not to move anyone toward a checkout.
 */
export const hero = {
  badge: "Zilkee trust center",

  /**
   * Rendered as separate lines with a line break between them, which is
   * suppressed below the `sm` breakpoint. Authored as lines rather than
   * one string so the break point is editable without touching JSX.
   */
  headlineLines: ["What Zilkee customers", "actually said."],

  /** `{total}` is substituted from the review summary. */
  subheadline:
    "{total} customer reviews, video testimonials from Zilkee customers, and the answers to the questions people ask before ordering.",

  primaryCta: { label: "Read reviews", href: "/reviews" } satisfies CtaLink,
  secondaryCta: { label: "Watch videos", href: "/videos" } satisfies CtaLink,

  stats: {
    /** `{average}` substituted. */
    ratingLabel: "Average {average} out of 5 stars",
    /** `{average}` is emphasised, `{total}` inline. */
    ratingSummary: {
      before: "",
      after: " from {total} reviews",
    },
    /** `{positiveShare}` substituted. */
    positive: "{positiveShare}% rated 4 stars or higher",
    /** `{platform}` substituted. */
    source: "Collected by {platform}",
  },

  /**
   * Zilkee's own product photography, taken from the storefront's CDN and
   * self-hosted here so the hero does not depend on an external host and
   * the visitor's browser makes no third-party request.
   *
   * Selected from Zilkee's published catalog as the strongest hero
   * candidate: a three-quarter studio frame in which the wordmark reads
   * the right way up and both the IDE and SATA connectors — the whole
   * point of the product — are visible. It carries no promotional text
   * and is not an AI-generated composite, unlike several other images in
   * the catalog.
   *
   * The source is square on a white background, so it is rendered
   * `object-contain` inside the hero's aspect box — the letterboxing is
   * invisible against the page and nothing is cropped out of frame.
   */
  media: {
    src: "/product/zilkee-converter-three-quarter.jpg",
    alt: "The Zilkee Lost File Recovery Pro converter, showing its built-in IDE and SATA connectors",
    width: 1080,
    height: 1080,
    provenance: "supplied",
  } satisfies ImageAsset,
} as const;

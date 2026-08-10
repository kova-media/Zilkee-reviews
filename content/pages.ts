import { company } from "./company";
import type { PageIntro } from "./types";

/**
 * Intros and page-level copy for the reviews and videos archives.
 * The contact page owns its own module; the legal pages live in
 * `content/legal/`.
 */

export const reviewsPage = {
  intro: {
    eyebrow: "Review archive",
    title: "Every review, searchable",
    /** `{total}` and `{platform}` substituted. */
    lede: "{total} reviews collected by {platform} since Zilkee started selling this product. Nothing is filtered out, and filtering to one star is a supported thing to do.",
    breadcrumbLabel: "Reviews",
  } satisfies PageIntro,

  stats: {
    averageLabel: "Average rating",
    positiveLabel: "Rated 4 stars or higher",
    asOfLabel: "Figures read",
  },

  /** Screen-reader heading for the archive region. */
  archiveHeading: "Review archive",

  schemaNote: `Every review on this page was imported from ${company.reviewPlatform.name}'s public review widget and is reproduced verbatim, including its original spelling and punctuation. Nothing has been rewritten, shortened for tone, or filtered by rating. Where Zilkee replied to a review, the reply is shown with it.`,
} as const;

export const videosPage = {
  intro: {
    eyebrow: "On camera",
    title: "Video testimonials",
    /** `{count}` substituted with the number of real recordings. */
    lede: "Every customer testimonial Zilkee has published, {count} in total, gathered from the storefront homepage and product page.",
    breadcrumbLabel: "Videos",
  } satisfies PageIntro,

  notice:
    "All {count} recordings are real and already published by Zilkee, and are streamed from Zilkee’s own CDN. None has been transcribed, so no transcript or summary is shown — describing a video nobody has watched would be invention.",

  galleryHeading: "All testimonials",
} as const;

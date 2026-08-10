import type { PageIntro } from "./types";

/**
 * Intros and page-level copy for the reviews and videos archives.
 * The contact page owns its own module; the legal pages live in
 * `content/legal/`.
 */

export const reviewsPage = {
  intro: {
    eyebrow: "Review archive",
    title: "Customer reviews",
    /** `{total}` and `{platform}` substituted. */
    lede: "{total} customer reviews of Zilkee products, collected by {platform}.",
    breadcrumbLabel: "Reviews",
  } satisfies PageIntro,

  stats: {
    averageLabel: "Average rating",
    positiveLabel: "Rated 4 stars or higher",
    totalLabel: "Reviews",
  },

  /** Screen-reader heading for the archive region. */
  archiveHeading: "Review archive",

} as const;

export const videosPage = {
  intro: {
    eyebrow: "On camera",
    title: "Video testimonials",
    /** `{count}` substituted with the number of real recordings. */
    lede: "Zilkee customers talking about their own recoveries.",
    breadcrumbLabel: "Videos",
  } satisfies PageIntro,

  galleryHeading: "All testimonials",
} as const;

import reviewsData from "./data/reviews.json";
import { company } from "./company";
import type { Inline, Review, ReviewsMeta } from "./types";

/**
 * The Zilkee review archive.
 *
 * Every record in `data/reviews.json` is a real review collected by
 * Judge.me and published on zilkee.com. It was imported from Judge.me's
 * public review widget endpoint
 * (`api.judge.me/reviews/reviews_for_widget`), which needs no
 * credentials, by crawling every product that carries reviews in both
 * sort directions — the endpoint paginates to a hard ceiling of 1000
 * records per ordering, and the union of both directions is what makes
 * the flagship product's full set reachable.
 *
 * Review text is verbatim. HTML entities were decoded and block tags
 * became paragraph breaks; nothing was rewritten, trimmed for tone, or
 * summarised. No name, date, rating, photograph or reply on this site
 * was authored by anyone but the customer or Zilkee support.
 *
 * The aggregate rating, review count and distribution are NOT stored
 * here — they are computed from this array in `src/lib/reviews.ts`, so
 * they cannot drift from the archive they describe.
 */
export const reviews = reviewsData as Review[];

export const reviewsMeta: ReviewsMeta = {
  platform: "judgeme",
  /** Date the archive was imported from Judge.me. */
  importedOn: "2026-08-10",
  /**
   * Order-matched verification is off for most of this store's history,
   * so only a small number of records carry it. The UI reports the real
   * count rather than implying every review is order-verified.
   */
  orderVerificationEnabled: true,
  provenance: "supplied",
};

/* ------------------------------------------------------------------ */
/* UI copy                                                             */
/* ------------------------------------------------------------------ */

export const reviewCardCopy = {
  expand: "Read full review",
  collapse: "Show less",
  photosLabel: "Photographs from this customer",
  responseHeading: "Response from Zilkee",
  videoBadge: "Video",
  verifiedBadge: "Verified purchase",
  platformLabels: {
    judgeme: company.reviewPlatform.name,
    direct: "Direct",
  },
  /** `{author}` substituted. */
  openLabel: "Read the full review from {author}",
  /** `{rating}` substituted. */
  ratingLabel: "{rating} out of 5 stars",
  /** Shown when a review was published under a retired product name. */
  publishedAs: "Reviewed as {name}",
  /** `{author}` substituted — the source supplies no caption. */
  photoAlt: "Photograph attached to {author}’s review",
} as const;

export const reviewSummaryCopy = {
  distributionHeading: "Rating distribution",
  /** `{average}` substituted. */
  averageLabel: "Average rating {average} out of 5",
  basedOn: {
    before: "Based on ",
    after: " reviews",
  },
  readOn: {
    before: "Imported from {platform} on ",
    after: "",
  },
  /** `{oneStar}` substituted. */
  unfiltered:
    "Every band is published, including {oneStar} one-star ratings. Nothing is filtered out.",
  source: {
    heading: "Where these come from",
    body: `Collected by ${company.reviewPlatform.name}, a third-party review platform, after purchase. Zilkee cannot edit or delete an individual review.`,
  },
  verification: {
    heading: "On “verified purchase”",
    /** `{verified}` and `{total}` substituted. */
    enabled: [
      "Judge.me marks a review as an order-matched purchase only when it can tie it to a real order. ",
      { text: "{verified} of the {total} reviews here carry that flag", marks: ["strong"] },
      "; the rest were collected before order matching was in use, or through channels that do not set it. A missing badge is not a sign the review is fake — it means the match could not be made.",
    ] as Inline[],
    disabled: `Order matching is not currently switched on in ${company.reviewPlatform.name}, so no review on this site carries a verified badge.`,
  },
  /** `{band}`, `{percent}`, `{count}` substituted. */
  bandSummary: "{band} stars: {percent} percent, {count} reviews",
  bandFilterLabel: "Filter to {summary}",
  bandLabel: "{band} star",
} as const;

export const reviewFiltersCopy = {
  searchLabel: "Search reviews",
  searchPlaceholder: "Search reviews — try “IDE”, “laptop” or “photos”",
  productLabel: "Filter by product",
  allProducts: "All products",
  sortLabel: "Sort reviews",
  sortOptions: {
    newest: "Newest first",
    oldest: "Oldest first",
    highest: "Highest rated",
    lowest: "Lowest rated",
  },
  groupLabel: "Filter reviews",
  allRatings: "All ratings",
  ratingChip: "{rating} star",
  toggles: [
    { key: "withPhotos", label: "With photos" },
    { key: "withVideo", label: "With video" },
    { key: "verifiedOnly", label: "Verified purchases" },
  ],
  verifiedDisabledTitle: `Order matching is not enabled in ${company.reviewPlatform.name} for this store.`,
  resultCount: {
    before: "Showing ",
    after: " of {total} reviews",
  },
  clearFilters: "Clear filters",
} as const;

export const reviewArchiveCopy = {
  /** `{count}` substituted. */
  loadMore: "Load {count} more",
  remainingSingular: "{count} more review in this view",
  remainingPlural: "{count} more reviews in this view",
  exhausted: "That is every review in this view.",
  empty: {
    heading: "No reviews match that",
    body: "Try a broader search, or clear the filters to see everything.",
    action: "Clear filters",
  },
} as const;

export const reviewDetailCopy = {
  eyebrow: "{rating} out of 5",
  fallbackTitle: "Review from {author}",
  collectedBy: "Collected by ",
  collectedByDirect: "Zilkee directly",
  unverifiedNote: `This review is not marked as an order-matched purchase. ${company.reviewPlatform.name} sets that flag only where it can tie a review to an order, which it cannot do for reviews collected before order matching was in use.`,
  verifiedNote: `${company.reviewPlatform.name} matched this review to a real order.`,
  photosHeading: "Photographs from this customer",
  responseHeading: "Response from Zilkee",
  videoHeading: "Video from this customer",
  backToArchive: "All reviews",
  relatedHeading: "More reviews of {product}",
  relatedFallbackProduct: "this product",
} as const;

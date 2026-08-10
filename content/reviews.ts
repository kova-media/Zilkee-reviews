import reviewsData from "./data/reviews.json";
import { company } from "./company";
import type { Review, ReviewsMeta } from "./types";

/**
 * The Zilkee review archive.
 *
 * Records in `data/reviews.json` are customer reviews collected by
 * Judge.me and published on zilkee.com, imported from Judge.me's public
 * review widget endpoint. Review text is stored verbatim.
 *
 * The aggregate rating, review count and distribution are computed from
 * this array in `src/lib/reviews.ts` rather than stored, so they cannot
 * drift from the archive they describe.
 */
export const reviews = reviewsData as Review[];

export const reviewsMeta: ReviewsMeta = {
  platform: "judgeme",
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
  photosHeading: "Photographs from this customer",
  responseHeading: "Response from Zilkee",
  videoHeading: "Video from this customer",
  backToArchive: "All reviews",
  relatedHeading: "More reviews of {product}",
  relatedFallbackProduct: "this product",
} as const;

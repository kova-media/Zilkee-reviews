import reviewsData from "./data/reviews.json";
import { company } from "./company";
import type { Review, ReviewsMeta } from "./types";

/**
 * Reviews are synchronized from the publicly rendered product review
 * sections on zilkee.com. The sync reads the visible review cards and
 * follows the storefront's own pagination; it does not require account
 * credentials or a private review-platform API.
 */
export const reviews = reviewsData as Review[];

export const reviewsMeta: ReviewsMeta = {
  platform: "direct",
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
    direct: company.reviewPlatform.name,
  },
  openLabel: "Read the full review from {author}",
  ratingLabel: "{rating} out of 5 stars",
  publishedAs: "Reviewed as {name}",
  photoAlt: "Photograph attached to {author}’s review",
} as const;

export const reviewSummaryCopy = {
  distributionHeading: "Rating distribution",
  averageLabel: "Average rating {average} out of 5",
  basedOn: { before: "Based on ", after: " reviews" },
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
  resultCount: { before: "Showing ", after: " of {total} reviews" },
  clearFilters: "Clear filters",
} as const;

export const reviewArchiveCopy = {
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
  collectedBy: "Published on ",
  collectedByDirect: "the Zilkee storefront",
  photosHeading: "Photographs from this customer",
  responseHeading: "Response from Zilkee",
  videoHeading: "Video from this customer",
  backToArchive: "All reviews",
  relatedHeading: "More reviews of {product}",
  relatedFallbackProduct: "this product",
} as const;

import { reviews, reviewsMeta } from "@content/reviews";
import { products } from "@content/products";
import type {
  Rating,
  RatingDistribution,
  Review,
  ReviewFiltersState,
  ReviewSort,
  ReviewSummaryData,
} from "@/lib/types";

/**
 * Queries over the imported Judge.me archive.
 *
 * The aggregate is computed here rather than stored, so the headline
 * rating, the review count and the distribution are all statements about
 * the array actually rendered on the page. There is no second copy of
 * these numbers anywhere that could drift.
 */

/** Newest first, which is the order every surface defaults to. */
export const allReviews: Review[] = [...reviews].sort((a, b) =>
  b.date.localeCompare(a.date),
);

function buildSummary(source: Review[]): ReviewSummaryData {
  const distribution: RatingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let total = 0;
  let verifiedCount = 0;

  for (const review of source) {
    distribution[review.rating] += 1;
    total += review.rating;
    if (review.verifiedPurchase) verifiedCount += 1;
  }

  const count = source.length;
  return {
    // Two decimal places, matching how Judge.me publishes it.
    average: count ? Math.round((total / count) * 100) / 100 : 0,
    total: count,
    distribution,
    platform: reviewsMeta.platform,
    importedOn: reviewsMeta.importedOn,
    provenance: reviewsMeta.provenance,
    orderVerificationEnabled: reviewsMeta.orderVerificationEnabled,
    verifiedCount,
  };
}

export const reviewSummary: ReviewSummaryData = buildSummary(allReviews);

/** Share rated four stars or higher. */
export const positiveShare = Math.round(
  ((reviewSummary.distribution[5] + reviewSummary.distribution[4]) /
    reviewSummary.total) *
    100,
);

export function distributionPercent(rating: Rating): number {
  return Math.round(
    (reviewSummary.distribution[rating] / reviewSummary.total) * 100,
  );
}

/**
 * Reviews shown on the homepage.
 *
 * A bounded, recent slice rather than the whole archive: the full set is
 * 1,445 records and shipping all of them to the browser on the landing
 * page would cost far more than the section is worth. The complete
 * archive lives on /reviews.
 */
export const HOMEPAGE_REVIEW_COUNT = 36;
export const homepageReviews: Review[] = allReviews.slice(
  0,
  HOMEPAGE_REVIEW_COUNT,
);

/**
 * Reviews featured at the top of the homepage.
 *
 * Chosen mechanically — the most recent reviews that have a title, body
 * long enough to read as a story, and a photograph or a published Zilkee
 * response — rather than hand-picked for flattery. Every rating band is
 * eligible; nothing filters on score.
 */
export const featuredReviews: Review[] = allReviews
  .filter(
    (review) =>
      review.title &&
      review.body.length > 180 &&
      (review.photos?.length || review.response),
  )
  .slice(0, 3);

/** Reviews that carry customer photographs, newest first. */
export const reviewsWithPhotos: Review[] = allReviews.filter(
  (review) => review.photos?.length,
);

export function getReviewBySlug(slug: string): Review | undefined {
  return allReviews.find((review) => review.slug === slug);
}

export function getReviewsByIds(ids: readonly string[]): Review[] {
  const wanted = new Set(ids);
  return allReviews.filter((review) => wanted.has(review.id));
}

/* ------------------------------------------------------------------ */
/* Search, filter, sort                                                */
/* ------------------------------------------------------------------ */

const productSearchTerms: ReadonlyMap<string, string> = new Map(
  products.map((product) => [
    product.id,
    [product.name, product.shortName, ...(product.retiredNames ?? [])].join(" "),
  ]),
);

function searchHaystack(review: Review): string {
  return [
    review.author,
    review.title,
    review.body,
    review.context,
    review.publishedProductName,
    productSearchTerms.get(review.productId),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function filterReviews(
  source: Review[],
  filters: ReviewFiltersState,
): Review[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = source.filter((review) => {
    if (filters.productId !== "all" && review.productId !== filters.productId) {
      return false;
    }
    if (filters.rating !== "all" && review.rating !== filters.rating) {
      return false;
    }
    if (filters.withPhotos && !review.photos?.length) return false;
    if (filters.withVideo && !review.videoId) return false;
    if (filters.verifiedOnly && !review.verifiedPurchase) return false;
    if (query && !searchHaystack(review).includes(query)) return false;
    return true;
  });

  return sortReviews(filtered, filters.sort);
}

export function sortReviews(source: Review[], sort: ReviewSort): Review[] {
  const sorted = [...source];
  switch (sort) {
    case "oldest":
      return sorted.sort((a, b) => a.date.localeCompare(b.date));
    case "highest":
      // Ties broken by recency so equal ratings still read newest-first.
      return sorted.sort(
        (a, b) => b.rating - a.rating || b.date.localeCompare(a.date),
      );
    case "lowest":
      return sorted.sort(
        (a, b) => a.rating - b.rating || b.date.localeCompare(a.date),
      );
    case "newest":
    default:
      return sorted.sort((a, b) => b.date.localeCompare(a.date));
  }
}

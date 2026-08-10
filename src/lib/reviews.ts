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
 * The nine reviews the homepage opens with.
 *
 * Curated from the full archive rather than taken off the top of it.
 * Each is four or five stars, long enough to describe what actually
 * happened, and reports a completed job; together they cover five
 * products and five different situations, so the section does not say
 * the same thing nine times.
 *
 * Identified by review id, which Judge.me keeps stable across re-imports
 * (slugs and ordering are regenerated, ids are not). A review that
 * disappears upstream simply drops out of the list.
 */
const HOMEPAGE_FEATURED_IDS: readonly string[] = [
  "a4b8491d-5aa5-4940-9b52-ebd2ad4178b0", // 4★ old family DVDs, finally playable
  "44d604b5-26cc-420b-a681-816f4d6e8cd1", // 5★ VHS tapes out of the attic
  "e1fee547-df2b-4a41-b45a-49b59bd53436", // 5★ CD/DVD reader rescued a dead laptop
  "97ba087e-e35b-4156-892e-621c6922b617", // 5★ drive a technician had written off
  "160f927b-ec84-4f2f-a131-765df1211b49", // 5★ non-technical owner, three old drives
  "26a5dfb4-98f0-4dec-994a-3f0ebeb782cc", // 5★ recovered after a $1,074 lab quote
  "f50511e3-f374-4c59-a2ea-c19dc4c08c9a", // 5★ PC-to-PC transfer, with a photo
  "8820fa9a-53ae-4ad2-a866-f90f4baa8523", // 5★ docking station, day-to-day use
  "015b8cee-1891-4dff-b6fa-c3ed125e2945", // 5★ father-in-law's crashed PC, with a photo
];

const reviewsById: ReadonlyMap<string, Review> = new Map(
  allReviews.map((review) => [review.id, review]),
);

export const homepageFeaturedReviews: Review[] = HOMEPAGE_FEATURED_IDS.map(
  (id) => reviewsById.get(id),
).filter((review): review is Review => review !== undefined);

/**
 * Reviews shown in the homepage archive section.
 *
 * A bounded slice rather than the whole archive: the full set is 1,445
 * records and shipping all of them to the browser on the landing page
 * would cost far more than the section is worth. The complete archive
 * lives on /reviews, where nothing is curated.
 *
 * The archive component sorts by date, so the featured nine only stay on
 * the first page while they remain the most recent records here. That is
 * what the `date <` filter below guarantees: everything behind "Load
 * more" predates the oldest featured review.
 */
const OLDEST_FEATURED_DATE = homepageFeaturedReviews.reduce(
  (oldest, review) => (review.date < oldest ? review.date : oldest),
  "9999-12-31",
);

export const HOMEPAGE_REVIEW_COUNT = 36;
export const homepageReviews: Review[] = [
  ...homepageFeaturedReviews,
  ...allReviews.filter(
    (review) =>
      review.rating >= 4 &&
      review.body.length >= 120 &&
      review.date < OLDEST_FEATURED_DATE,
  ),
].slice(0, HOMEPAGE_REVIEW_COUNT);

/**
 * The three reviews in the homepage's "What customers say" section.
 *
 * The most prominent review slots on the site, so they are curated to the
 * same standard as `HOMEPAGE_FEATURED_IDS`: five stars, a specific story
 * with an outcome rather than general praise, and three different
 * products. Rendered in the order listed.
 */
const FEATURED_REVIEW_IDS: readonly string[] = [
  "5906fd6d-ff15-49c2-9154-e9c265d2602b", // 5★ decades-old drives, none refused — with a photo
  "54e91a92-4c68-41b6-b558-09e60a850828", // 5★ failed Samsung SSD cloned back to working
  "b30df70f-0049-442d-8277-ef047aa844f9", // 5★ office drives, backup held, free replacement
];

export const featuredReviews: Review[] = FEATURED_REVIEW_IDS.map((id) =>
  reviewsById.get(id),
).filter((review): review is Review => review !== undefined);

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

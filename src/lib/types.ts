/**
 * UI state types.
 *
 * Content shapes live in `content/types.ts` — this file holds only types
 * that describe what the interface is *doing*, which is not content and
 * would never come from a CMS. Content types are re-exported so
 * components have one import site for both.
 */
import type { Rating } from "@content/types";

export type {
  FaqCategory,
  FaqCategoryOption,
  FaqItem,
  GalleryItem,
  ImageAsset,
  ReviewPhoto,
  ReviewsMeta,
  Inline,
  MetricIcon,
  Product,
  Provenance,
  Rating,
  RatingDistribution,
  Review,
  ReviewPlatform,
  ReviewSummaryData,
  RichBlock,
  SectionHeading,
  TrustMetric,
  VideoTestimonial,
} from "@content/types";

export type ReviewSort = "newest" | "oldest" | "highest" | "lowest";

export interface ReviewFiltersState {
  query: string;
  productId: string | "all";
  rating: Rating | "all";
  withPhotos: boolean;
  withVideo: boolean;
  verifiedOnly: boolean;
  sort: ReviewSort;
}

/** Keys of the boolean attribute filters, for the toggle rail. */
export type ReviewToggleKey = "withPhotos" | "withVideo" | "verifiedOnly";

export const DEFAULT_REVIEW_FILTERS: ReviewFiltersState = {
  query: "",
  productId: "all",
  rating: "all",
  withPhotos: false,
  withVideo: false,
  verifiedOnly: false,
  sort: "newest",
};

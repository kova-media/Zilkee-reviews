"use client";

import * as React from "react";
import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ReviewCard } from "./review-card";
import { ReviewFiltersBar } from "./review-filters";
import { ReviewSummary } from "./review-summary";
import { reviewArchiveCopy } from "@content/reviews";
import { filterReviews } from "@/lib/reviews";
import { interpolate } from "@/lib/interpolate";
import {
  DEFAULT_REVIEW_FILTERS,
  type Rating,
  type Review,
  type ReviewFiltersState,
  type ReviewSummaryData,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;

interface ReviewArchiveProps {
  reviews: Review[];
  summary?: ReviewSummaryData;
  /** Renders the aggregate panel above the controls. */
  showSummary?: boolean;
  className?: string;
}

/**
 * The archive. Filtering runs against the loaded set in a `useMemo`, and
 * "Load more" reveals another page rather than fetching — the full
 * Judge.me export will replace this with a paged request, so the state
 * shape (`visible`, reset on filter change) is already the shape that
 * change needs.
 */
export function ReviewArchive({
  reviews,
  summary,
  showSummary = false,
  className,
}: ReviewArchiveProps) {
  const [filters, setFilters] = React.useState<ReviewFiltersState>(
    DEFAULT_REVIEW_FILTERS,
  );
  const [visible, setVisible] = React.useState(PAGE_SIZE);

  /**
   * `?photos=1` opens the archive already filtered to reviews carrying
   * customer photographs — the destination the homepage gallery links to.
   *
   * Applied after mount, from `window.location`, rather than through
   * `useSearchParams`: that hook opts the whole subtree out of static
   * prerendering, which would strip the entire review archive from the
   * server-rendered HTML. The archive is the substance of this page, so
   * it renders on the server and the filter is applied a frame later.
   */
  React.useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("photos");
    if (wanted === "1") {
      setFilters((current) => ({ ...current, withPhotos: true }));
    }
  }, []);

  const results = React.useMemo(
    () => filterReviews(reviews, filters),
    [reviews, filters],
  );

  const update = React.useCallback((next: Partial<ReviewFiltersState>) => {
    setFilters((current) => ({ ...current, ...next }));
    setVisible(PAGE_SIZE);
  }, []);

  const reset = React.useCallback(() => {
    setFilters(DEFAULT_REVIEW_FILTERS);
    setVisible(PAGE_SIZE);
  }, []);

  const shown = results.slice(0, visible);
  const remaining = results.length - shown.length;

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      {showSummary && summary ? (
        <ReviewSummary
          summary={summary}
          activeRating={filters.rating}
          onSelectRating={(rating: Rating) =>
            update({ rating: filters.rating === rating ? "all" : rating })
          }
        />
      ) : null}

      <ReviewFiltersBar
        filters={filters}
        onChange={update}
        onReset={reset}
        resultCount={shown.length}
        totalCount={reviews.length}
        verificationAvailable={summary?.orderVerificationEnabled ?? false}
      />


      {shown.length > 0 ? (
        <>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((review) => (
              <li key={review.id} className="h-full">
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>

          {remaining > 0 ? (
            <div className="flex flex-col items-center gap-3 pt-2">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setVisible((count) => count + PAGE_SIZE)}
              >
                {interpolate(reviewArchiveCopy.loadMore, {
                  count: Math.min(remaining, PAGE_SIZE),
                })}
              </Button>
              <p className="text-sm text-muted">
                {interpolate(
                  remaining === 1
                    ? reviewArchiveCopy.remainingSingular
                    : reviewArchiveCopy.remainingPlural,
                  { count: remaining },
                )}
              </p>
            </div>
          ) : (
            <p className="pt-2 text-center text-sm text-muted">
              {reviewArchiveCopy.exhausted}
            </p>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-[var(--radius-panel)] border border-dashed border-line-strong px-6 py-16 text-center">
          <SearchX aria-hidden="true" className="size-7 text-faint" />
          <div>
            <p className="font-semibold text-ink">
              {reviewArchiveCopy.empty.heading}
            </p>
            <p className="measure mx-auto mt-1 text-sm text-muted">
              {reviewArchiveCopy.empty.body}
            </p>
          </div>
          <Button variant="secondary" onClick={reset}>
            {reviewArchiveCopy.empty.action}
          </Button>
        </div>
      )}
    </div>
  );
}

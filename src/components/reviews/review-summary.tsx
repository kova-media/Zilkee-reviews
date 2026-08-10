"use client";

import { RatingDistribution } from "./rating-distribution";
import { RatingStars } from "./rating-stars";
import { reviewSummaryCopy } from "@content/reviews";
import { interpolate } from "@/lib/interpolate";
import type { Rating, ReviewSummaryData } from "@/lib/types";
import { cn, formatCount } from "@/lib/utils";

interface ReviewSummaryProps {
  summary: ReviewSummaryData;
  onSelectRating?: (rating: Rating) => void;
  activeRating?: Rating | "all";
  className?: string;
}

/** The aggregate panel: the score and the full rating distribution. */
export function ReviewSummary({
  summary,
  onSelectRating,
  activeRating,
  className,
}: ReviewSummaryProps) {
  return (
    <div
      className={cn(
        "grid gap-8 rounded-[var(--radius-panel)] border border-line bg-canvas p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12",
        className,
      )}
    >
      {/* Score */}
      <div className="flex flex-col items-start justify-center border-line lg:border-r lg:pr-8">
        <p className="font-display text-[3.5rem] font-bold leading-none tracking-tight text-ink">
          {summary.average.toFixed(2)}
        </p>
        <RatingStars
          value={summary.average}
          size="lg"
          className="mt-3"
          label={interpolate(reviewSummaryCopy.averageLabel, {
            average: summary.average,
          })}
        />
        <p className="mt-3 text-sm text-muted">
          {reviewSummaryCopy.basedOn.before}
          <span className="font-semibold text-ink">
            {formatCount(summary.total)}
          </span>
          {reviewSummaryCopy.basedOn.after}
        </p>
      </div>

      {/* Distribution */}
      <div className="flex flex-col justify-center">
        <h3 className="sr-only">{reviewSummaryCopy.distributionHeading}</h3>
        <RatingDistribution
          distribution={summary.distribution}
          total={summary.total}
          onSelect={onSelectRating}
          activeRating={activeRating}
        />
      </div>

    </div>
  );
}

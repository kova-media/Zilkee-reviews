"use client";

import { Info, ShieldAlert } from "lucide-react";

import { RatingDistribution } from "./rating-distribution";
import { RatingStars } from "./rating-stars";
import { InlineContent } from "@/components/rich-text";
import { company } from "@content/company";
import { reviewSummaryCopy } from "@content/reviews";
import { interpolate } from "@/lib/interpolate";
import type { Rating, ReviewSummaryData } from "@/lib/types";
import { cn, formatCount, formatDate } from "@/lib/utils";

interface ReviewSummaryProps {
  summary: ReviewSummaryData;
  onSelectRating?: (rating: Rating) => void;
  activeRating?: Rating | "all";
  className?: string;
}

/**
 * The aggregate panel. Three things sit together deliberately: the score,
 * the full distribution, and an honest statement of how the reviews were
 * collected and what "verified" does and does not mean here. Presenting
 * the score without the last two is what makes an aggregate look like
 * marketing.
 */
export function ReviewSummary({
  summary,
  onSelectRating,
  activeRating,
  className,
}: ReviewSummaryProps) {
  return (
    <div
      className={cn(
        "grid gap-8 rounded-[var(--radius-panel)] border border-line bg-canvas p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,18rem)] lg:gap-10",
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
        <p className="mt-1 text-xs text-faint">
          {interpolate(reviewSummaryCopy.readOn.before, {
            platform: company.reviewPlatform.name,
          })}
          <time dateTime={summary.importedOn}>
            {formatDate(summary.importedOn)}
          </time>
          {reviewSummaryCopy.readOn.after}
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
        <p className="mt-4 px-2 text-xs text-muted">
          {interpolate(reviewSummaryCopy.unfiltered, {
            oneStar: formatCount(summary.distribution[1]),
          })}
        </p>
      </div>

      {/* How reviews are collected */}
      <div className="flex flex-col gap-4 border-line lg:border-l lg:pl-8">
        <div className="flex gap-2.5">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
          <div>
            <h3 className="text-sm font-semibold text-ink">
              {reviewSummaryCopy.source.heading}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {reviewSummaryCopy.source.body}
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <ShieldAlert
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-flag"
          />
          <div>
            <h3 className="text-sm font-semibold text-ink">
              {reviewSummaryCopy.verification.heading}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {summary.orderVerificationEnabled ? (
                <InlineContent
                  content={reviewSummaryCopy.verification.enabled}
                  values={{
                    verified: formatCount(summary.verifiedCount),
                    total: formatCount(summary.total),
                  }}
                />
              ) : (
                reviewSummaryCopy.verification.disabled
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

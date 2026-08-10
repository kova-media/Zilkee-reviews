"use client";

import { motion, useReducedMotion } from "framer-motion";

import { reviewSummaryCopy } from "@content/reviews";
import { interpolate } from "@/lib/interpolate";
import type { Rating, RatingDistribution as Distribution } from "@/lib/types";
import { cn, formatCount } from "@/lib/utils";

const BANDS: Rating[] = [5, 4, 3, 2, 1];

interface RatingDistributionProps {
  distribution: Distribution;
  total: number;
  /** When set, clicking a band filters the archive to that rating. */
  onSelect?: (rating: Rating) => void;
  activeRating?: Rating | "all";
  className?: string;
}

/**
 * Every band is shown, including the ones that are not flattering. That is
 * the whole argument of the section: a distribution with the low end
 * trimmed off is the thing a sceptical reader is looking for.
 */
export function RatingDistribution({
  distribution,
  total,
  onSelect,
  activeRating = "all",
  className,
}: RatingDistributionProps) {
  const reduced = useReducedMotion();

  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {BANDS.map((band) => {
        const count = distribution[band];
        const percent = total > 0 ? Math.round((count / total) * 100) : 0;
        const isActive = activeRating === band;

        // The row is announced once, via the label on the wrapper. The
        // visual parts are hidden so the count is not read twice.
        const row = (
          <span aria-hidden="true" className="flex flex-1 items-center gap-3">
            <span className="w-14 shrink-0 text-left text-sm tabular-nums text-body">
              {interpolate(reviewSummaryCopy.bandLabel, { band })}
            </span>
            <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-soft">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full bg-brand"
                initial={{ width: reduced ? `${percent}%` : 0 }}
                whileInView={{ width: `${percent}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: reduced ? 0 : 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </span>
            <span className="w-[5.5rem] shrink-0 text-right text-sm tabular-nums text-muted">
              {percent}%{" "}
              <span className="text-faint">({formatCount(count)})</span>
            </span>
          </span>
        );

        const summary = interpolate(reviewSummaryCopy.bandSummary, {
          band,
          percent,
          count: formatCount(count),
        });

        return (
          <li key={band}>
            {onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(band)}
                aria-pressed={isActive}
                aria-label={interpolate(reviewSummaryCopy.bandFilterLabel, {
                  summary,
                })}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-soft",
                  isActive && "bg-tint hover:bg-tint",
                )}
              >
                {row}
              </button>
            ) : (
              <div className="flex items-center gap-3 px-2 py-1.5">
                <span className="sr-only">{summary}</span>
                {row}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

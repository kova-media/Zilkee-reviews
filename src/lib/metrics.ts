import { trustMetrics as authoredMetrics } from "@content/metrics";
import { positiveShare, reviewSummary } from "@/lib/reviews";
import { interpolate } from "@/lib/interpolate";
import { formatCount } from "@/lib/utils";
import type { TrustMetric } from "@/lib/types";

/**
 * Resolves the `{average}`, `{total}` and `{positiveShare}` tokens the
 * metric content is authored with.
 *
 * Doing it here rather than inside `MetricCard` keeps the card a pure
 * presentational component — it renders whatever `TrustMetric` it is
 * handed and knows nothing about the review data.
 */
const tokens = {
  average: reviewSummary.average.toFixed(2),
  total: formatCount(reviewSummary.total),
  positiveShare,
};

export const trustMetrics: TrustMetric[] = authoredMetrics.map((metric) => ({
  ...metric,
  value: metric.value === null ? null : interpolate(metric.value, tokens),
  detail: interpolate(metric.detail, tokens),
  note: metric.note ? interpolate(metric.note, tokens) : undefined,
}));

export { metricsDisclosure } from "@content/metrics";

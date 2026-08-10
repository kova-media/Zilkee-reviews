import {
  Building2,
  Lock,
  Mail,
  Shield,
  Star,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { ProvenanceBadge } from "@/components/provenance";
import { metricCardCopy } from "@content/ui";
import type { MetricIcon, TrustMetric } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons: Record<MetricIcon, LucideIcon> = {
  star: Star,
  shield: Shield,
  wrench: Wrench,
  mail: Mail,
  building: Building2,
  lock: Lock,
};

/**
 * A metric with no confirmed figure renders as a stated absence rather
 * than being dropped from the grid. A reader learning that the warranty
 * period is not published yet is better served than one who never sees
 * the question raised.
 */
export function MetricCard({
  metric,
  className,
}: {
  metric: TrustMetric;
  className?: string;
}) {
  const Icon = icons[metric.icon];
  const hasValue = metric.value !== null;

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[var(--radius-panel)] border bg-canvas p-6 transition-[border-color,box-shadow] duration-300 hover:shadow-[var(--shadow-card)]",
        hasValue ? "border-line hover:border-line-strong" : "border-flag/25",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "flex size-10 items-center justify-center rounded-full",
            hasValue ? "bg-tint text-brand-ink" : "bg-flag-soft text-flag",
          )}
        >
          <Icon className="size-[1.125rem]" />
        </span>
        <ProvenanceBadge provenance={metric.provenance} />
      </div>

      <p
        className={cn(
          "mt-5 font-display font-bold tracking-tight",
          hasValue
            ? "text-[2.25rem] leading-none text-ink"
            : "text-base leading-snug text-muted",
        )}
      >
        {hasValue ? metric.value : metricCardCopy.noValue}
      </p>

      <h3 className="mt-2 text-[0.9375rem] font-semibold text-ink">
        {metric.label}
      </h3>
      <p className="mt-1.5 flex-1 text-sm text-muted">{metric.detail}</p>

      {metric.note ? (
        <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
          {metric.note}
        </p>
      ) : null}
    </article>
  );
}

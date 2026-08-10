import { AlertTriangle, FlaskConical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { provenanceCopy } from "@content/ui";
import type { Provenance } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * The visible half of the content-integrity rule.
 *
 * `src/lib/types.ts` requires every publishable record to declare where
 * it came from; this component is what makes that declaration legible to
 * a reader. Supplied content renders nothing. Anything else renders a
 * marker that cannot be mistaken for decoration — a distinct violet that
 * appears nowhere else in the palette, so a single glance at any screen
 * shows which parts of it are load-bearing.
 */

export function ProvenanceBadge({
  provenance,
  className,
  size = "sm",
}: {
  /** `undefined` means real content and renders nothing. */
  provenance?: Provenance;
  className?: string;
  size?: "sm" | "md";
}) {
  if (!provenance || provenance === "supplied") return null;
  const { label, description } = provenanceCopy[provenance];
  const Icon = provenance === "placeholder" ? FlaskConical : AlertTriangle;

  return (
    <Badge variant="flag" size={size} className={cn("uppercase tracking-wide", className)}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      <span className="sr-only">— {description}</span>
    </Badge>
  );
}

/**
 * Full-width explanation, used once per section that contains
 * non-supplied content so the badges are never the only signal.
 */
export function ProvenanceNote({
  children,
  provenance = "placeholder",
  className,
}: {
  children: React.ReactNode;
  provenance?: Exclude<Provenance, "supplied">;
  className?: string;
}) {
  const Icon = provenance === "placeholder" ? FlaskConical : AlertTriangle;
  return (
    <p
      className={cn(
        "flex items-start gap-2.5 rounded-[var(--radius-card)] border border-flag/20 bg-flag-soft px-4 py-3 text-sm text-body",
        className,
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-flag" />
      <span>{children}</span>
    </p>
  );
}

/** Dotted frame drawn around empty media slots awaiting real assets. */
export function PlaceholderFrame({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-dashed border-line-strong bg-[repeating-linear-gradient(135deg,var(--color-soft)_0px,var(--color-soft)_10px,var(--color-canvas)_10px,var(--color-canvas)_20px)]",
        className,
      )}
    >
      {children ?? (
        <span className="px-4 text-center text-xs font-medium text-muted">
          {label}
        </span>
      )}
    </div>
  );
}

import { cn } from "@/lib/utils";

const STAR_PATH =
  "M10 1.6l2.65 5.37 5.93.86-4.29 4.18 1.01 5.9L10 15.13l-5.3 2.78 1.01-5.9L1.42 7.83l5.93-.86L10 1.6z";

const sizes = {
  sm: "size-3.5",
  md: "size-[1.125rem]",
  lg: "size-6",
  xl: "size-7",
} as const;

interface RatingStarsProps {
  /** Supports fractional values, e.g. 4.55. */
  value: number;
  size?: keyof typeof sizes;
  className?: string;
  /**
   * Stars are always paired with a visible numeric rating, so the SVG
   * itself is decorative by default. Pass a label only where it stands
   * alone.
   */
  label?: string;
}

/**
 * The amber fill alone measures 2.4:1 on white, under the 3:1 required
 * for meaningful graphics, so each star carries a darker edge that
 * clears it. Partial stars are drawn with a clip rather than a second
 * overlaid element, which keeps the shape crisp at small sizes.
 */
export function RatingStars({
  value,
  size = "md",
  className,
  label,
}: RatingStarsProps) {
  const clamped = Math.max(0, Math.min(5, value));

  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.max(0, Math.min(1, clamped - index));
        return (
          <svg
            key={index}
            viewBox="0 0 20 20"
            className={cn(sizes[size], "shrink-0")}
            aria-hidden="true"
            focusable="false"
          >
            {/* Empty state — a hairline outline so the count is always readable */}
            <path
              d={STAR_PATH}
              fill="var(--color-soft)"
              stroke="var(--color-line-strong)"
              strokeWidth={1}
              strokeLinejoin="round"
            />
            {fill > 0 ? (
              <g
                style={{
                  clipPath: `inset(0 ${(1 - fill) * 100}% 0 0)`,
                }}
              >
                <path
                  d={STAR_PATH}
                  fill="var(--color-star)"
                  stroke="var(--color-star-edge)"
                  strokeWidth={1}
                  strokeLinejoin="round"
                />
              </g>
            ) : null}
          </svg>
        );
      })}
    </span>
  );
}

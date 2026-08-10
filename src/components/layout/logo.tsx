import { wordmark } from "@content/navigation";
import { cn } from "@/lib/utils";

/**
 * Wordmark. The two halves are weighted differently so they read as one
 * lockup; the words themselves come from the content layer. The mark is
 * the brand green — used here as a shape, not as text colour.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 28 28"
        className="size-7 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="28" height="28" rx="8" fill="var(--color-ink)" />
        <path
          d="M8 10.5h12l-8.5 9.5H20"
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-[1.0625rem] font-bold tracking-tight text-ink">
        {wordmark.strong}
        <span className="font-medium text-muted">{wordmark.light}</span>
      </span>
    </span>
  );
}

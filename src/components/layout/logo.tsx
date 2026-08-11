import { wordmark } from "@content/navigation";
import { cn } from "@/lib/utils";

/**
 * Wordmark. Type only — no icon. The two halves are weighted and coloured
 * differently so they read as one lockup; the words themselves come from
 * the content layer.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center", className)}>
      <span className="font-display text-[1.0625rem] font-bold tracking-tight text-ink">
        {wordmark.strong}
        <span className="font-medium text-muted">{wordmark.light}</span>
      </span>
    </span>
  );
}

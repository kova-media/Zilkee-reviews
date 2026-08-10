import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-medium leading-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        neutral: "border-line bg-canvas text-body",
        subtle: "border-transparent bg-soft text-body",
        brand: "border-brand-soft bg-tint text-brand-ink",
        /** Reserved for provenance markers — never for decoration. */
        flag: "border-flag/25 bg-flag-soft text-flag",
        outline: "border-line-strong bg-transparent text-ink",
      },
      size: {
        sm: "px-2 py-1 text-[0.6875rem] [&_svg]:size-3",
        md: "px-2.5 py-1.5 text-xs [&_svg]:size-3.5",
      },
    },
    defaultVariants: { variant: "neutral", size: "sm" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { badgeVariants };

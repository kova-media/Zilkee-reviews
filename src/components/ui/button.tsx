import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Pill buttons, matching the Zilkee storefront.
 *
 * Brand green is not offered as a button fill: #40ac12 measures 2.98:1
 * against white, so white-on-green text would fail WCAG AA. The
 * storefront's own primary button is charcoal, so `primary` follows it
 * and green is kept for accents.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[var(--ease-out-soft)] disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-white shadow-[var(--shadow-card)] hover:bg-ink/90 hover:shadow-[var(--shadow-lift)]",
        secondary:
          "border border-line-strong bg-canvas text-ink hover:border-ink/30 hover:bg-soft",
        ghost: "text-ink hover:bg-soft",
        link: "text-brand-ink underline underline-offset-4 hover:text-ink rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-sm [&_svg]:size-4",
        md: "h-11 px-6 text-[0.9375rem] [&_svg]:size-4",
        lg: "h-[3.25rem] px-8 text-base [&_svg]:size-[1.125rem]",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };

import * as React from "react";
import { cn } from "@/lib/utils";

type Width = "default" | "wide" | "narrow" | "prose";

const widths: Record<Width, string> = {
  narrow: "max-w-3xl",
  prose: "max-w-[46rem]",
  default: "max-w-[73.125rem]", // 1170px — matches the storefront grid
  wide: "max-w-[85rem]",
};

export function Container({
  width = "default",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { width?: Width }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        widths[width],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

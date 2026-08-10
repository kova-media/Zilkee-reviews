import { cn } from "@/lib/utils";

/**
 * Editorial body styling for the legal and policy pages.
 *
 * Written as descendant selectors rather than pulling in the typography
 * plugin — this is the only place long-form prose appears, and the rules
 * needed fit in a dozen lines.
 */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "measure text-body",
        "[&>*+*]:mt-5",
        "[&_h2]:mt-12 [&_h2]:text-h3 [&_h2]:first:mt-0",
        "[&_h3]:mt-8 [&_h3]:text-[1.0625rem] [&_h3]:font-semibold [&_h3]:text-ink",
        "[&_p]:leading-relaxed",
        "[&_a]:text-brand-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-ink",
        "[&_strong]:font-semibold [&_strong]:text-ink",
        "[&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2.5 [&_ul]:pl-1",
        "[&_li]:relative [&_li]:pl-6",
        "[&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.6875rem] [&_li]:before:size-1.5 [&_li]:before:rounded-full [&_li]:before:bg-brand",
        "[&_dl]:flex [&_dl]:flex-col [&_dl]:gap-4",
        "[&_dt]:font-semibold [&_dt]:text-ink",
        className,
      )}
    >
      {children}
    </div>
  );
}

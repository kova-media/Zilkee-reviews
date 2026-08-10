import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "./container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Shared opening block for every page except the homepage. Carries the
 * clearance the fixed transparent header needs, so no page has to
 * remember to add it.
 */
export function PageHeader({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  lede?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border-b border-line bg-panel", className)}>
      <Container>
        <div className="pb-14 pt-28 lg:pb-20 lg:pt-40">
          {crumbs?.length ? (
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
                {crumbs.map((crumb, index) => (
                  <li key={crumb.label} className="flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight
                        aria-hidden="true"
                        className="size-3.5 text-faint"
                      />
                    ) : null}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-ink">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <Reveal>
            {eyebrow ? (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="max-w-4xl text-h1">{title}</h1>
            {lede ? (
              <div className="measure mt-5 text-lede text-body">{lede}</div>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </Reveal>
        </div>
      </Container>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { resolvedProductCta } from "@/lib/product-cta";

/**
 * Product band, rendered once in the root layout so it sits at the foot
 * of every page, directly above the footer.
 *
 * Deliberately a quiet band rather than a hero panel: a visitor who has
 * just read 1,445 reviews needs a door, not a pitch. Copy and product
 * both come from the content layer — see `content/product-cta.ts`.
 */
export function ProductCta() {
  if (!resolvedProductCta) return null;
  const { eyebrow, title, body, href, label, hint } = resolvedProductCta;

  return (
    <section
      aria-labelledby="product-cta-title"
      className="border-t border-line bg-tint py-12 sm:py-14"
    >
      <Container>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
              {eyebrow}
            </p>
            <h2
              id="product-cta-title"
              className="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl"
            >
              {title}
            </h2>
            <p className="measure mt-2 text-sm text-body">{body}</p>
          </div>

          <Button asChild size="lg" className="shrink-0">
            <a href={href} rel="noopener">
              {label}
              <span className="sr-only"> — {hint}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </Container>
    </section>
  );
}

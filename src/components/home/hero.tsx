import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { RatingStars } from "@/components/reviews/rating-stars";
import { Reveal } from "@/components/motion/reveal";
import { company } from "@content/company";
import { hero } from "@content/hero";
import { positiveShare, reviewSummary } from "@/lib/reviews";
import { interpolate } from "@/lib/interpolate";
import { formatCount, formatDate } from "@/lib/utils";

/**
 * Homepage hero. Layout and motion only — every string comes from
 * `content/hero.ts`, and the figures from the review summary.
 */
export function Hero() {
  const tokens = {
    average: reviewSummary.average.toFixed(2),
    total: formatCount(reviewSummary.total),
    oneStar: formatCount(reviewSummary.distribution[1]),
    positiveShare,
    platform: company.reviewPlatform.name,
  };

  return (
    <section className="relative overflow-hidden bg-canvas">
      {/* A single soft wash behind the headline. Static, not animated. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[36rem] bg-[radial-gradient(60%_50%_at_50%_50%,var(--color-tint)_0%,transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 pb-16 pt-32 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20 lg:pb-28 lg:pt-48">
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-canvas/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink backdrop-blur">
              {hero.badge}
            </p>

            {/* The break is suppressed below `sm`, so the space after it
                is what keeps the lines from running together there. */}
            <h1 className="text-display">
              {hero.headlineLines.map((line, index) => (
                <React.Fragment key={index}>
                  {index > 0 ? (
                    <>
                      <br className="hidden sm:block" />{" "}
                    </>
                  ) : null}
                  {line}
                </React.Fragment>
              ))}
            </h1>

            <p className="measure mt-6 text-lede text-body">
              {interpolate(hero.subheadline, tokens)}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href={hero.secondaryCta.href}>
                  <PlayCircle aria-hidden="true" />
                  {hero.secondaryCta.label}
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
              <div className="flex items-center gap-3">
                <RatingStars
                  value={reviewSummary.average}
                  label={interpolate(hero.stats.ratingLabel, tokens)}
                />
                <p className="text-sm text-body">
                  {hero.stats.ratingSummary.before}
                  <span className="font-semibold text-ink">
                    {tokens.average}
                  </span>
                  {interpolate(hero.stats.ratingSummary.after, tokens)}
                </p>
              </div>
              <p className="text-sm text-muted">
                {interpolate(hero.stats.positive, tokens)}
              </p>
            </div>

            <p className="mt-3 text-xs text-faint">
              {interpolate(hero.stats.source.before, tokens)}
              <time dateTime={reviewSummary.importedOn}>
                {formatDate(reviewSummary.importedOn)}
              </time>
              {hero.stats.source.after}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              {/* Same aspect boxes the placeholder held, so the layout is
                  unchanged. `priority` because this is the LCP element. */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-canvas sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={hero.media.src}
                  alt={hero.media.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34rem, (min-width: 640px) 90vw, 100vw"
                  className="object-contain"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

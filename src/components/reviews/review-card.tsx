"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, PlayCircle, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ProvenanceBadge } from "@/components/provenance";
import { RatingStars } from "./rating-stars";
import { reviewCardCopy } from "@content/reviews";
import { productName } from "@/lib/products";
import { interpolate } from "@/lib/interpolate";
import type { Review } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

const EXPAND_THRESHOLD = 280;

interface ReviewCardProps {
  review: Review;
  /** `feature` is the large homepage treatment; `list` is the archive row. */
  variant?: "feature" | "list";
  /** Heading level, so each page keeps a valid outline. */
  headingLevel?: "h3" | "h4";
  className?: string;
}

export function ReviewCard({
  review,
  variant = "list",
  headingLevel: Heading = "h3",
  className,
}: ReviewCardProps) {
  const [expanded, setExpanded] = React.useState(false);
  // Per-instance, not per-review: the same review can appear twice on one
  // page (featured above, archive below), and a review-derived id would
  // collide there and break the expand button's aria-controls.
  const bodyId = `${React.useId()}-body`;
  const isLong = review.body.length > EXPAND_THRESHOLD;
  const isFeature = variant === "feature";
  // Imported records omit `provenance` entirely: they are real by
  // construction. Only an explicit non-supplied value flags a card.
  const isPlaceholder =
    review.provenance !== undefined && review.provenance !== "supplied";

  return (
    <article
      className={cn(
        "group relative isolate flex h-full flex-col rounded-[var(--radius-panel)] border bg-canvas transition-[border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-soft)]",
        isPlaceholder ? "border-flag/25" : "border-line",
        "hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[var(--shadow-lift)]",
        isFeature ? "p-7 sm:p-8" : "p-6",
        className,
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <RatingStars
          value={review.rating}
          size={isFeature ? "lg" : "md"}
          label={interpolate(reviewCardCopy.ratingLabel, {
            rating: review.rating,
          })}
        />
        <div className="flex flex-wrap items-center gap-2">
          <ProvenanceBadge provenance={review.provenance} />
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <CalendarDays aria-hidden="true" className="size-3.5" />
            <time dateTime={review.date}>{formatDate(review.date)}</time>
          </span>
        </div>
      </header>

      {review.title ? (
        <Heading
          className={cn(
            "mt-4 font-semibold text-ink",
            isFeature ? "text-h3" : "text-[1.0625rem] leading-snug",
          )}
        >
          {review.title}
        </Heading>
      ) : null}

      <div className="mt-3 flex-1">
        <blockquote
          id={bodyId}
          className={cn(
            "text-body",
            isFeature ? "text-lede" : "text-[0.9375rem]",
            !expanded && isLong && "line-clamp-5",
          )}
        >
          {review.body}
        </blockquote>

        {isLong ? (
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            aria-controls={bodyId}
            className="relative z-10 mt-2 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline"
          >
            {expanded ? reviewCardCopy.collapse : reviewCardCopy.expand}
          </button>
        ) : null}
      </div>

      {review.photos?.length ? (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={reviewCardCopy.photosLabel}>
          {review.photos.map((photo, index) => (
            <li key={index}>
              {/* Real customer photograph. Square thumbnail with
                  object-cover so a mixed set of aspect ratios still
                  forms a tidy row; the detail page shows them uncropped. */}
              <span className="relative block size-16 overflow-hidden rounded-lg border border-line bg-soft sm:size-20">
                <Image
                  src={photo.src}
                  alt={interpolate(reviewCardCopy.photoAlt, { author: review.author })}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {review.response ? (
        <div className="mt-5 rounded-[var(--radius-card)] border-l-2 border-brand bg-tint/60 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-ink">
            {reviewCardCopy.responseHeading}
          </p>
          <p className="mt-1.5 text-sm text-body">{review.response.body}</p>
        </div>
      ) : null}

      <footer className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
        <div className="min-w-0">
          <p
            className={cn(
              "truncate font-semibold text-ink",
              isPlaceholder && "font-normal italic text-muted",
            )}
          >
            {review.author}
          </p>
          <p className="mt-0.5 truncate text-sm text-muted">
            {productName(review.productId)}
            {review.context ? ` · ${review.context}` : null}
          </p>
          {review.publishedProductName ? (
            <p className="mt-0.5 truncate text-xs text-faint">
              {interpolate(reviewCardCopy.publishedAs, {
                name: review.publishedProductName,
              })}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {review.videoId ? (
            <Badge variant="subtle">
              <PlayCircle aria-hidden="true" />
              {reviewCardCopy.videoBadge}
            </Badge>
          ) : null}
          {review.verifiedPurchase ? (
            <Badge variant="brand">
              <ShieldCheck aria-hidden="true" />
              {reviewCardCopy.verifiedBadge}
            </Badge>
          ) : null}
          <Badge variant="neutral">
            {reviewCardCopy.platformLabels[review.platform]}
          </Badge>
        </div>
      </footer>

      {/* Whole-card link. Kept last so the interactive controls above stay
          reachable, and hidden from the accessibility tree in favour of
          the visible text link it overlays. */}
      <Link
        href={`/reviews/${review.slug}`}
        className="absolute inset-0 rounded-[var(--radius-panel)] focus-visible:outline-2"
      >
        <span className="sr-only">
          {interpolate(reviewCardCopy.openLabel, { author: review.author })}
        </span>
      </Link>
    </article>
  );
}

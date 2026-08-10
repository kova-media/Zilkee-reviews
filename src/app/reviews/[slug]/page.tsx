import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, CalendarDays, Package } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";

import { RatingStars } from "@/components/reviews/rating-stars";
import { Reveal } from "@/components/motion/reveal";
import { ReviewCard } from "@/components/reviews/review-card";
import { Section } from "@/components/layout/section";
import { VideoCard } from "@/components/videos/video-card";

import { company } from "@content/company";
import { reviewCardCopy, reviewDetailCopy } from "@content/reviews";
import { seo } from "@content/seo";
import { breadcrumbs } from "@content/ui";
import { getProduct } from "@/lib/products";
import { allReviews, getReviewBySlug } from "@/lib/reviews";
import { getVideoById } from "@/lib/videos";
import { interpolate } from "@/lib/interpolate";
import { dynamicPageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  buildGraph,
  reviewSchema,
  webPageSchema,
} from "@/lib/schema";
import { formatDate, truncateWords } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allReviews.map((review) => ({ slug: review.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const review = getReviewBySlug(slug);
  if (!review) return { title: seo.dynamic.reviewNotFoundTitle };

  return dynamicPageMetadata({
    path: `/reviews/${review.slug}`,
    title: interpolate(seo.dynamic.reviewTitle, {
      rating: review.rating,
      author: review.author,
    }),
    description: truncateWords(review.body, 155),
    indexable: true,
    ogType: "article",
    publishedTime: review.date,
  });
}

export default async function ReviewDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const review = getReviewBySlug(slug);
  if (!review) notFound();

  const product = getProduct(review.productId);
  const video = review.videoId ? getVideoById(review.videoId) : undefined;
  const title =
    review.title ??
    interpolate(reviewDetailCopy.fallbackTitle, { author: review.author });

  // Same product, excluding this one.
  const related = allReviews
    .filter(
      (item) => item.id !== review.id && item.productId === review.productId,
    )
    .slice(0, 3);

  const graph = buildGraph([
    webPageSchema({
      path: `/reviews/${review.slug}`,
      name: interpolate(reviewDetailCopy.fallbackTitle, {
        author: review.author,
      }),
      description: truncateWords(review.body, 155),
    }),
    breadcrumbSchema([
      { name: breadcrumbs.home, path: "/" },
      { name: breadcrumbs.reviews, path: "/reviews" },
      { name: review.title ?? review.author, path: `/reviews/${review.slug}` },
    ]),
    reviewSchema(review),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={interpolate(reviewDetailCopy.eyebrow, {
          rating: review.rating,
        })}
        title={title}
        crumbs={[
          { label: breadcrumbs.home, href: "/" },
          { label: breadcrumbs.reviews, href: "/reviews" },
          { label: review.title ?? review.author },
        ]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <RatingStars
            value={review.rating}
            size="lg"
            label={`${review.rating} out of 5 stars`}
          />
          <span className="inline-flex items-center gap-2 text-sm text-muted">
            <CalendarDays aria-hidden="true" className="size-4" />
            <time dateTime={review.date}>{formatDate(review.date)}</time>
          </span>
          {product ? (
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <Package aria-hidden="true" className="size-4" />
              {product.shortName}
            </span>
          ) : null}
        </div>
      </PageHeader>

      <Section width="narrow">

        <Reveal>
          <blockquote className="border-l-2 border-brand pl-6 text-lede text-ink">
            {review.body}
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <div className="flex-1">
              <p className="font-semibold text-ink">{review.author}</p>
              {review.context ? (
                <p className="mt-0.5 text-sm text-muted">{review.context}</p>
              ) : null}
            </div>
            <Badge variant="neutral" size="md">
              {reviewDetailCopy.collectedBy}
              {review.platform === "judgeme"
                ? company.reviewPlatform.name
                : reviewDetailCopy.collectedByDirect}
            </Badge>
          </div>

          <p className="mt-4 text-sm text-muted">
            {review.verifiedPurchase
              ? reviewDetailCopy.verifiedNote
              : reviewDetailCopy.unverifiedNote}
          </p>
        </Reveal>

        {review.photos?.length ? (
          <Reveal className="mt-12">
            <h2 className="text-h3">{reviewDetailCopy.photosHeading}</h2>
            {/* Shown at their real aspect ratio here, unlike the
                square thumbnails on the cards. */}
            <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {review.photos.map((photo, index) => (
                <li key={index}>
                  <Image
                    src={photo.src}
                    alt={interpolate(reviewCardCopy.photoAlt, {
                      author: review.author,
                    })}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 640px) 15rem, 45vw"
                    className="h-auto w-full rounded-[var(--radius-card)] border border-line"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        {review.response ? (
          <Reveal className="mt-12">
            <h2 className="text-h3">{reviewDetailCopy.responseHeading}</h2>
            <div className="mt-4 rounded-[var(--radius-card)] border-l-2 border-brand bg-tint/60 px-6 py-5">
              <p className="text-body">{review.response.body}</p>
              {review.response.date ? (
                <p className="mt-3 text-sm text-muted">
                  <time dateTime={review.response.date}>
                    {formatDate(review.response.date)}
                  </time>
                </p>
              ) : null}
            </div>
          </Reveal>
        ) : null}

        {video ? (
          <Reveal className="mt-12">
            <h2 className="text-h3">{reviewDetailCopy.videoHeading}</h2>
            <div className="mt-5">
              <VideoCard video={video} headingLevel="h3" />
            </div>
          </Reveal>
        ) : null}

        <div className="mt-14 border-t border-line pt-8">
          <Button asChild variant="secondary">
            <Link href="/reviews">
              <ArrowLeft aria-hidden="true" />
              {reviewDetailCopy.backToArchive}
            </Link>
          </Button>
        </div>
      </Section>

      {related.length > 0 ? (
        <Section tone="panel" divided>
          <Container className="px-0">
            <h2 className="text-h3">
              {interpolate(reviewDetailCopy.relatedHeading, {
                product:
                  product?.shortName ??
                  reviewDetailCopy.relatedFallbackProduct,
              })}
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.id} className="h-full">
                  <ReviewCard review={item} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <JsonLd graph={graph} />
    </>
  );
}

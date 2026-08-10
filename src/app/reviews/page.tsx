import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { ReviewArchive } from "@/components/reviews/review-archive";
import { Section } from "@/components/layout/section";
import { RatingStars } from "@/components/reviews/rating-stars";

import { company } from "@content/company";
import { reviewsPage } from "@content/pages";
import { seo } from "@content/seo";
import { breadcrumbs } from "@content/ui";
import {
  allReviews,
  featuredReviews,
  positiveShare,
  reviewSummary,
} from "@/lib/reviews";
import { interpolate } from "@/lib/interpolate";
import { pageMetadata } from "@/lib/seo";
import {
  aggregateRatingSchema,
  breadcrumbSchema,
  buildGraph,
  reviewListSchema,
  webPageSchema,
} from "@/lib/schema";
import { formatCount, formatDate } from "@/lib/utils";

const tokens = {
  total: formatCount(reviewSummary.total),
  platform: company.reviewPlatform.name,
};

export const metadata: Metadata = pageMetadata(seo.pages.reviews, tokens);

export default function ReviewsPage() {
  const graph = buildGraph([
    webPageSchema({
      path: seo.pages.reviews.path,
      name: seo.pages.reviews.title,
      description: interpolate(seo.pages.reviews.description, tokens),
    }),
    breadcrumbSchema([
      { name: breadcrumbs.home, path: "/" },
      { name: breadcrumbs.reviews, path: "/reviews" },
    ]),
    aggregateRatingSchema(),
    reviewListSchema(featuredReviews),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={reviewsPage.intro.eyebrow}
        title={reviewsPage.intro.title}
        crumbs={[
          { label: breadcrumbs.home, href: "/" },
          { label: reviewsPage.intro.breadcrumbLabel },
        ]}
        lede={interpolate(reviewsPage.intro.lede ?? "", tokens)}
      >
        <dl className="flex flex-wrap items-center gap-x-10 gap-y-5">
          <div>
            <dt className="text-sm text-muted">
              {reviewsPage.stats.averageLabel}
            </dt>
            <dd className="mt-1.5 flex items-center gap-2.5">
              <span className="font-display text-2xl font-bold text-ink">
                {reviewSummary.average.toFixed(2)}
              </span>
              <RatingStars
                value={reviewSummary.average}
                label={`${reviewSummary.average} out of 5`}
              />
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">
              {reviewsPage.stats.positiveLabel}
            </dt>
            <dd className="mt-1.5 font-display text-2xl font-bold text-ink">
              {positiveShare}%
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{reviewsPage.stats.asOfLabel}</dt>
            <dd className="mt-1.5 font-display text-2xl font-bold text-ink">
              <time dateTime={reviewSummary.importedOn}>
                {formatDate(reviewSummary.importedOn)}
              </time>
            </dd>
          </div>
        </dl>
      </PageHeader>

      <Section>
        <Reveal>
          <h2 className="sr-only">{reviewsPage.archiveHeading}</h2>
          <ReviewArchive
            reviews={allReviews}
            summary={reviewSummary}
            showSummary
          />
        </Reveal>
      </Section>

      <Container className="pb-20">
        <p className="measure text-sm text-muted">{reviewsPage.schemaNote}</p>
      </Container>

      <JsonLd graph={graph} />
    </>
  );
}

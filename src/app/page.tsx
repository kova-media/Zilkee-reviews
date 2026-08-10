import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/faq-section";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/home/hero";
import { JsonLd } from "@/components/json-ld";
import { MetricCard } from "@/components/metric-card";
import { ProvenanceNote } from "@/components/provenance";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ReviewArchive } from "@/components/reviews/review-archive";
import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewSummary } from "@/components/reviews/review-summary";
import { Section, SectionHeader } from "@/components/layout/section";
import { VideoCard } from "@/components/videos/video-card";

import { faqs } from "@content/faq";
import { galleryCopy } from "@content/gallery";

import { homepage } from "@content/homepage";
import { seo } from "@content/seo";
import { videos } from "@content/videos";
import { trustMetrics } from "@/lib/metrics";
import {
  featuredReviews,
  homepageReviews,
  reviewSummary,
} from "@/lib/reviews";
import {
  homepageGalleryDisclosure,
  homepageGalleryPhotos,
} from "@/lib/gallery";
import { featuredVideos } from "@/lib/videos";
import { interpolate } from "@/lib/interpolate";
import { pageMetadata } from "@/lib/seo";
import {
  aggregateRatingSchema,
  breadcrumbSchema,
  buildGraph,
  faqSchema,
  reviewListSchema,
  videoSchema,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata(seo.pages.home);

const { sections, contactCta } = homepage;

export default function HomePage() {
  const graph = buildGraph([
    webPageSchema({
      path: seo.pages.home.path,
      name: seo.pages.home.title,
      description: seo.pages.home.description,
    }),
    breadcrumbSchema([{ name: "Home", path: "/" }]),
    aggregateRatingSchema(),
    reviewListSchema(featuredReviews),
    faqSchema(),
    ...videos.map(videoSchema),
  ]);

  return (
    <>
      {/* 1 — Hero */}
      <Hero />

      {/* 2 — Trust summary */}
      <Section tone="panel" id="ratings" divided>
        <SectionHeader {...sections.trustSummary} />
        <Reveal className="mt-12">
          <ReviewSummary summary={reviewSummary} />
        </Reveal>
      </Section>

      {/* 3 — Featured reviews */}
      <Section id="featured">
        <SectionHeader {...sections.featuredReviews} />
        <RevealGroup className="mt-12 grid gap-5 lg:grid-cols-3">
          {featuredReviews.map((review) => (
            <RevealItem key={review.id} className="h-full">
              <ReviewCard review={review} variant="feature" />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex justify-center">
          <Button asChild variant="secondary" size="lg">
            <Link href={homepage.featuredReviewsCta.href}>
              {homepage.featuredReviewsCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </Section>

      {/* 4 — Video testimonials */}
      <Section tone="panel" id="videos" divided>
        <SectionHeader
          {...sections.videos}
          lede={interpolate(sections.videos.lede ?? "", {
            count: featuredVideos.length,
          })}
        />
        <Reveal className="mx-auto mt-8 max-w-2xl">
          <ProvenanceNote>{homepage.videoNotice}</ProvenanceNote>
        </Reveal>
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {featuredVideos.map((video) => (
            <RevealItem key={video.id} className="h-full">
              <VideoCard video={video} />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex justify-center">
          <Button asChild variant="secondary" size="lg">
            <Link href={homepage.videosCta.href}>
              {homepage.videosCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </Section>

      {/* 5 — Trust metrics */}
      <Section id="metrics">
        <SectionHeader {...sections.metrics} />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trustMetrics.map((metric) => (
            <RevealItem key={metric.id} className="h-full">
              <MetricCard metric={metric} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* 6 — Customer photo gallery */}
      <Section tone="panel" id="gallery" divided>
        <SectionHeader
          {...sections.gallery}
          lede={homepageGalleryDisclosure}
        />
        <Reveal className="mt-12">
          {/* A short selection. The full set is on /reviews. */}
          <Gallery items={homepageGalleryPhotos} />
        </Reveal>
        <Reveal className="mt-8 flex justify-center">
          <Link
            href={galleryCopy.viewAllHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline"
          >
            {galleryCopy.viewAll}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
      </Section>

      {/* 7 — Latest reviews */}
      <Section id="latest">
        <SectionHeader {...sections.latestReviews} />
        <Reveal className="mt-12">
          {/* A recent slice, not the whole archive: 1,445 records would
              be a very large payload for a landing page. The full set is
              on /reviews. */}
          <ReviewArchive reviews={homepageReviews} summary={reviewSummary} />
        </Reveal>
      </Section>

      {/* 8 — FAQ */}
      <Section tone="panel" id="faq" width="narrow" divided>
        <SectionHeader {...sections.faq} />
        <Reveal className="mt-12">
          <FaqSection items={faqs} />
        </Reveal>
      </Section>

      {/* 9 — Contact CTA */}
      <Section id="contact-cta">
        <div className="rounded-[var(--radius-panel)] border border-line bg-canvas px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12">
          <Reveal>
            <h2 className="text-h2">{contactCta.title}</h2>
            <p className="measure mx-auto mt-4 text-lede text-body">
              {contactCta.body}
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={contactCta.primary.href}>
                  {contactCta.primary.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={contactCta.secondary.href}>
                  <Mail aria-hidden="true" />
                  {contactCta.secondary.label}
                </a>
              </Button>
            </div>

            <p className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="size-4" />
                {contactCta.location}
              </span>
              <span>{contactCta.hours}</span>
            </p>
            <p className="mt-2 text-xs text-faint">{contactCta.phoneNote}</p>
          </Reveal>
        </div>
      </Section>

      <JsonLd graph={graph} />
    </>
  );
}

import { company } from "./company";
import { metricsDisclosure } from "./metrics";
import type { CtaLink, SectionHeading } from "./types";

/**
 * Homepage section headings and calls to action.
 *
 * The order of sections is fixed in the page component; the wording of
 * every one of them lives here. Two ledes are reused from the modules
 * that own the underlying content (metrics, gallery) so the explanation
 * and the data it describes cannot drift apart.
 */
export const homepage = {
  sections: {
    trustSummary: {
      eyebrow: "The aggregate",
      title: "The full rating, not the flattering part of it",
      lede: "Anyone can quote an average. What tells you more is the shape underneath it, and whether a company is willing to show you the bottom of the chart.",
    } satisfies SectionHeading,

    featuredReviews: {
      eyebrow: "In their words",
      title: "Reviews from real customers",
      lede: "These three are verbatim from Zilkee’s product page, collected by Judge.me. They are shown here with their dates attached — including the fact that two of them are from 2023 and describe an earlier version of the product.",
    } satisfies SectionHeading,

    videos: {
      eyebrow: "On camera",
      title: "Video testimonials",
      lede: "{count} customers recorded on video and published by Zilkee. Watch them here — no transcripts exist yet, and none has been written from a customer’s name alone.",
    } satisfies SectionHeading,

    metrics: {
      eyebrow: "The numbers",
      title: "What can be stood behind, and what can't",
      lede: metricsDisclosure,
    } satisfies SectionHeading,

    gallery: {
      eyebrow: "From customers",
      title: "Photo gallery",
      lede: undefined,
    } satisfies SectionHeading,

    latestReviews: {
      eyebrow: "The archive",
      title: "Search the reviews",
      lede: "Filter by product, by rating, or by whether a review has photos or video. The low ratings are in here too — filtering to one star is a supported thing to do.",
    } satisfies SectionHeading,

    faq: {
      eyebrow: "Before you buy",
      title: "Questions people actually ask",
      lede: "Including the ones with awkward answers.",
    } satisfies SectionHeading,
  },

  videoNotice:
    "These are Zilkee’s own published recordings, streamed from Zilkee’s CDN. No transcript or written summary exists for any of them yet, so none is shown — inventing one from a customer’s name would be exactly the thing this site exists to avoid.",

  featuredReviewsCta: {
    label: "Read every review",
    href: "/reviews",
  } satisfies CtaLink,

  videosCta: {
    label: "All video testimonials",
    href: "/videos",
  } satisfies CtaLink,

  contactCta: {
    title: "Still not sure?",
    body: "Send a photo of your drive to support before you order. If a Zilkee product will not help in your case, they will tell you so — that is a more useful answer than a sale.",
    primary: { label: "Contact support", href: "/contact" } satisfies CtaLink,
    secondary: {
      label: company.supportEmail,
      href: `mailto:${company.supportEmail}`,
      external: true,
    } satisfies CtaLink,
    location: company.location,
    hours: company.supportHours,
    phoneNote: "Support is by email. No phone line is published.",
  },
} as const;

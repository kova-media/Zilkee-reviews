import { company } from "./company";
import type { CtaLink, SectionHeading } from "./types";

/**
 * Homepage section headings and calls to action. The order of sections is
 * fixed in the page component; the wording of each lives here.
 */
export const homepage = {
  sections: {
    trustSummary: {
      eyebrow: "Rating",
      title: "How Zilkee customers rate their purchase",
    } satisfies SectionHeading,

    featuredReviews: {
      eyebrow: "In their words",
      title: "What customers say",
    } satisfies SectionHeading,

    videos: {
      eyebrow: "On camera",
      title: "Video testimonials",
    } satisfies SectionHeading,


    gallery: {
      eyebrow: "From customers",
      title: "Photo gallery",
      lede: undefined,
    } satisfies SectionHeading,

    latestReviews: {
      eyebrow: "The archive",
      title: "All reviews",
    } satisfies SectionHeading,

    faq: {
      eyebrow: "Before you buy",
      title: "Questions people actually ask",
      lede: "Including the ones with awkward answers.",
    } satisfies SectionHeading,
  },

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
    phone: company.supportPhone,
  },
} as const;

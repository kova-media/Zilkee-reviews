import { company } from "./company";
import type { SeoContent } from "./types";

/**
 * All metadata text: titles, descriptions, Open Graph and Twitter copy,
 * and the wording rendered into the generated share card.
 *
 * Descriptions are authored here rather than derived from page copy so
 * they can be tuned for search results without touching a component.
 */
export const seo: SeoContent = {
  titleTemplate: `%s — ${company.siteName}`,
  defaultTitle: "Zilkee Reviews — Independent Trust Centre",
  description:
    "Customer reviews, video testimonials and published policies for Zilkee data recovery products. Every rating is shown, including the low ones.",
  keywordsCategory: "technology",

  pages: {
    home: {
      path: "/",
      title: "Zilkee Reviews — Independent Trust Centre",
      description:
        "Customer reviews, video testimonials and published policies for Zilkee data recovery products. Every rating is shown, including the low ones.",
      ogType: "website",
    },
    reviews: {
      path: "/reviews",
      title: "All Zilkee reviews",
      /** `{total}` substituted from the review summary. */
      description:
        "Search and filter all {total} reviews collected for Zilkee products by Judge.me — including every one- and two-star rating.",
      ogType: "website",
    },
    videos: {
      path: "/videos",
      title: "Video testimonials",
      description:
        "Customer video testimonials for Zilkee data recovery products, with transcripts and summaries.",
      ogType: "website",
    },
    contact: {
      path: "/contact",
      title: "Contact support",
      description:
        "Reach Zilkee support by email. Business details, support hours, and what to include so you get a useful answer.",
      ogType: "website",
    },
    privacy: {
      path: "/privacy",
      title: "Privacy",
      description:
        "What ZilkeeReviews collects, what it does not, and what happens to files processed by Zilkee recovery software.",
      ogType: "website",
    },
    terms: {
      path: "/terms",
      title: "Terms",
      description:
        "Terms covering the use of ZilkeeReviews, how reviews are published, and where the authoritative purchase terms live.",
      ogType: "website",
    },
    accessibility: {
      path: "/accessibility",
      title: "Accessibility",
      description:
        "How ZilkeeReviews is built for accessibility, what has been tested, what is known to fall short, and how to report a problem.",
      ogType: "website",
    },
  },

  dynamic: {
    reviewTitle: "{rating}-star review from {author}",
    reviewPlaceholderTitle: "Placeholder review",
    reviewNotFoundTitle: "Review not found",
    videoNotFoundTitle: "Video not found",
    videoDescription:
      "Video testimonial from {author} about Zilkee data recovery.",
  },

  openGraph: {
    imageAlt: `${company.siteName} — every Zilkee rating, published in full`,
    card: {
      headline: "Every rating, published in full.",
      /** `{oneStar}` substituted. */
      description:
        "Customer reviews, video testimonials and published policies — including the {oneStar} one-star reviews.",
      /** `{total}` substituted. */
      averageLabel: "average of {total} reviews",
      positiveLabel: "rated 4 stars or higher",
      platformCredit: `Collected by ${company.reviewPlatform.name}`,
    },
  },
};

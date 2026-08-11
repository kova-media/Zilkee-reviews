import { company } from "@content/company";
import { faqs } from "@content/faq";
import { reviewSummary } from "@/lib/reviews";
import { seo } from "@content/seo";
import { getProduct, products } from "@/lib/products";
import type { Review, VideoTestimonial } from "@/lib/types";
import { interpolate } from "@/lib/interpolate";
import { isoDuration } from "@/lib/utils";

/**
 * Structured data.
 *
 * The same content rule applies here as everywhere else, and it matters
 * more in schema than in visible copy: markup that claims ratings or
 * reviews that are not real is both a trust problem and a manual-action
 * risk under Google's review snippet policies. So:
 *
 * - Only `supplied` reviews are emitted as `Review` nodes. Placeholders
 *   are visible on the page and absent from the markup.
 * - `aggregateRating` uses the real Judge.me figures only.
 * - No `Product` offer markup is emitted here; this site does not sell
 *   anything and should not compete with the storefront's own product
 *   markup in search results.
 */

const absolute = (path: string) => new URL(path, company.url).toString();

type Json = Record<string, unknown>;

export function organizationSchema(): Json {
  return {
    "@type": "Organization",
    "@id": `${company.url}/#organization`,
    name: company.legalName,
    url: company.storeUrl,
    email: company.supportEmail,
    address: {
      "@type": "PostalAddress",
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: company.supportEmail,
        telephone: company.supportPhone ?? undefined,
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": `${company.url}/#website`,
    url: company.url,
    name: company.siteName,
    description: seo.description,
    inLanguage: company.language,
    publisher: { "@id": `${company.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${company.url}/reviews?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** Aggregate rating from the real Judge.me export only. */
export function aggregateRatingSchema(): Json {
  return {
    "@type": "AggregateRating",
    ratingValue: reviewSummary.average,
    bestRating: 5,
    worstRating: 1,
    ratingCount: reviewSummary.total,
    reviewCount: reviewSummary.total,
    itemReviewed: {
      "@type": "Product",
      name: products[0].name,
      url: products[0].url ?? company.storeUrl,
      brand: { "@type": "Brand", name: company.legalName },
    },
  };
}

/** Emits nothing for placeholder reviews — by design. */
export function reviewSchema(review: Review): Json | null {
  // Imported records omit `provenance`; only an explicit
  // non-supplied value excludes a review from the markup.
  if (review.provenance && review.provenance !== "supplied") return null;
  const product = getProduct(review.productId);

  return {
    "@type": "Review",
    "@id": absolute(`/reviews/${review.slug}#review`),
    url: absolute(`/reviews/${review.slug}`),
    datePublished: review.date,
    reviewBody: review.body,
    author: { "@type": "Person", name: review.author },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
    },
    itemReviewed: product
      ? {
          "@type": "Product",
          name: product.name,
          url: product.url ?? company.storeUrl,
          brand: { "@type": "Brand", name: company.legalName },
        }
      : undefined,
    publisher: { "@type": "Organization", name: company.reviewPlatform.name },
  };
}

export function reviewListSchema(reviews: Review[]): Json | null {
  const nodes = reviews
    .map(reviewSchema)
    .filter((node): node is Json => node !== null);
  if (nodes.length === 0) return null;

  return {
    "@type": "ItemList",
    itemListElement: nodes.map((node, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: node,
    })),
  };
}

export function faqSchema(): Json {
  return {
    "@type": "FAQPage",
    "@id": `${company.url}/#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * VideoObject requires a thumbnail and an upload date. No poster frames
 * or recording dates have been supplied, so rather than invent either,
 * only videos with a real file emit markup and the optional fields are
 * omitted where unknown.
 */
export function videoSchema(video: VideoTestimonial): Json | null {
  if (video.provenance !== "supplied" || !video.src) return null;

  return {
    "@type": "VideoObject",
    "@id": absolute(`/videos/${video.slug}#video`),
    name: video.title,
    description:
      video.summaryProvenance === "supplied"
        ? video.summary
        : interpolate(seo.dynamic.videoDescription, { author: video.author }),
    contentUrl: video.src,
    url: absolute(`/videos/${video.slug}`),
    // Google requires an absolute thumbnail URL; posters are stored as
    // site-relative paths.
    thumbnailUrl: video.poster?.src ? [absolute(video.poster.src)] : undefined,
    uploadDate: video.date,
    duration: video.durationSeconds
      ? isoDuration(video.durationSeconds)
      : undefined,
    publisher: { "@id": `${company.url}/#organization` },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

export function webPageSchema({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}): Json {
  return {
    "@type": "WebPage",
    "@id": `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    isPartOf: { "@id": `${company.url}/#website` },
    about: { "@id": `${company.url}/#organization` },
    inLanguage: company.language,
  };
}

/**
 * Wraps nodes in a single `@graph`. One script tag per page keeps the
 * markup validatable and the node references resolvable.
 */
export function buildGraph(nodes: Array<Json | null | undefined>): string {
  const graph = nodes.filter((node): node is Json => Boolean(node));
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

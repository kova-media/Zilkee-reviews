/**
 * Content contracts for ZilkeeReviews.
 *
 * Everything a person might reasonably want to edit — copy, labels,
 * review data, policy prose, SEO text — is described here and authored in
 * the sibling files of this directory. Components import the resulting
 * objects and render them; they do not contain copy of their own.
 *
 * These interfaces are also the seam a CMS would slot into later. Each
 * content module exports a plain, serialisable object matching a type in
 * this file, so swapping a `const` for an `await fetchFromCms()` is a
 * change to one module rather than to every component that reads it.
 * For that reason the shapes here avoid functions, JSX, class names and
 * anything else that could not survive a round trip through JSON.
 */

/* ------------------------------------------------------------------ */
/* Rich text                                                           */
/* ------------------------------------------------------------------ */

/**
 * Inline emphasis. Intentionally a small, closed set: these map onto the
 * elements the design already uses, and a closed set is what keeps a
 * future CMS migration mechanical rather than interpretive.
 */
export type InlineMark = "strong" | "code" | "kbd";

export interface InlineSpan {
  text: string;
  marks?: InlineMark[];
  /** Renders the span as a link. Relative paths use client-side routing. */
  href?: string;
  /** Set for links that leave the site. */
  external?: boolean;
}

/** A bare string is the common case; spans carry marks or links. */
export type Inline = string | InlineSpan;

/**
 * Block-level content for long-form pages (privacy, terms,
 * accessibility). Deliberately close to the subset of Portable Text this
 * site actually needs, so the legal pages can be moved into a CMS
 * without redesigning their schema.
 */
export type RichBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; content: Inline[] }
  | { type: "list"; items: Inline[][] };

/* ------------------------------------------------------------------ */
/* Provenance                                                          */
/* ------------------------------------------------------------------ */

/**
 * Where a piece of content came from.
 *
 * - `supplied`    Real data handed over by Zilkee. Renders clean.
 * - `placeholder` Structural stand-in so layout can be evaluated before
 *                 real assets exist. Always renders a visible badge.
 * - `unverified`  A real claim that has not been substantiated, or one
 *                 contradicted elsewhere in Zilkee's published policies.
 *
 * The UI is required to mark anything that is not `supplied`, and only
 * `supplied` records are emitted into structured data.
 */
export type Provenance = "supplied" | "placeholder" | "unverified";

export type Rating = 1 | 2 | 3 | 4 | 5;

/* ------------------------------------------------------------------ */
/* Company and contact                                                 */
/* ------------------------------------------------------------------ */

export interface PostalAddress {
  locality: string;
  region: string;
  country: string;
  /** Street address, once confirmed. */
  streetAddress: string | null;
}

export interface CompanyContent {
  /** Name of this site. */
  siteName: string;
  /** Name of the business the site is about. */
  legalName: string;
  /** Canonical origin, no trailing slash. */
  url: string;
  locale: string;
  language: string;

  supportEmail: string;
  supportHours: string;
  /** `null` where no number is published. Never invent one. */
  supportPhone: string | null;

  location: string;
  address: PostalAddress;

  storeUrl: string;
  storeLabel: string;

  reviewPlatform: {
    name: string;
    url: string;
  };

  ownership: {
    heading: string;
    short: string;
    long: string;
  };
}

/* ------------------------------------------------------------------ */
/* Navigation and footer                                               */
/* ------------------------------------------------------------------ */

export interface NavLink {
  label: string;
  href: string;
  /** Marks links that leave the site. */
  external?: boolean;
}

export interface NavigationContent {
  /** Accessible names for the two nav landmarks and the menu toggle. */
  primaryLabel: string;
  mobileLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  homeLinkLabel: string;
  skipToContent: string;
  links: NavLink[];
  /** The button sitting to the right of the nav on desktop. */
  action: NavLink;
  /** Same destination, full-width wording, in the mobile panel. */
  mobileAction: NavLink;
}

export interface FooterColumn {
  heading: string;
  /** Landmark label, distinct from the visible heading. */
  ariaLabel: string;
  links: NavLink[];
}

export interface FooterContent {
  tagline: string;
  columns: FooterColumn[];
  /** `{year}` is substituted at render time. */
  copyright: string;
  platformCredit: {
    prefix: string;
    linkLabel: string;
  };
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export interface Product {
  id: string;
  /** The single public name. */
  name: string;
  shortName: string;
  /** Number of reviews in the archive, derived at import time. */
  reviewCount: number;
  /** Storefront URL, where the product is still listed. */
  url?: string;
  /** Retired names, kept only so search still matches older reviews. */
  retiredNames?: string[];
  description?: string;
}

/* ------------------------------------------------------------------ */
/* Media                                                              */
/* ------------------------------------------------------------------ */

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  provenance: Provenance;
}

/**
 * A customer photograph attached to a review. It has no author-supplied
 * caption, so alt text is generated from the reviewer's name at render
 * time rather than invented here.
 */
export interface ReviewPhoto {
  src: string;
  width: number;
  height: number;
}

/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */

export type ReviewPlatform = "judgeme" | "direct";

export interface ReviewResponse {
  body: string;
  /** Judge.me's widget does not expose reply dates, so this is usually absent. */
  date?: string;
}

export interface Review {
  id: string;
  slug: string;
  author: string;
  rating: Rating;
  title?: string;
  body: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  productId: string;
  /** What the customer was recovering, when supplied. Never inferred. */
  context?: string;
  /** Set when the review was published under a retired product name. */
  publishedProductName?: string;
  /**
   * Order-matched verification. False for every supplied review while
   * Judge.me order matching is switched off on the store.
   */
  verifiedPurchase: boolean;
  platform: ReviewPlatform;
  photos?: ReviewPhoto[];
  videoId?: string;
  response?: ReviewResponse;
  /** Omitted for imported records, which are real by construction. */
  provenance?: Provenance;
}

export interface RatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

/**
 * Metadata about the imported archive. The aggregate figures are NOT
 * here: they are computed from the review array itself so a hardcoded
 * number can never drift from the data it claims to summarise.
 */
export interface ReviewsMeta {
  platform: ReviewPlatform;
  /** ISO date the archive was imported from the review platform. */
  importedOn: string;
  orderVerificationEnabled: boolean;
  provenance: Provenance;
}

/** Derived at runtime from the review array. */
export interface ReviewSummaryData {
  average: number;
  total: number;
  distribution: RatingDistribution;
  platform: ReviewPlatform;
  importedOn: string;
  provenance: Provenance;
  orderVerificationEnabled: boolean;
  /** How many records actually carry an order-matched flag. */
  verifiedCount: number;
}


/* ------------------------------------------------------------------ */
/* Videos                                                              */
/* ------------------------------------------------------------------ */

export interface VideoTestimonial {
  id: string;
  slug: string;
  /** Customer name exactly as Zilkee publishes it. */
  author: string;
  /** Zilkee's own label beside the video, e.g. "Zilkee Customer". */
  role: string;
  title: string;
  src: string;
  /** Every Zilkee testimonial is filmed vertically. */
  aspect: "portrait" | "landscape";
  /** Where on zilkee.com the testimonial is published. */
  publishedOn: string[];
  /**
   * All optional and all currently absent: Zilkee publishes no
   * transcript, summary, poster frame, date or per-video product for
   * these recordings, and none is invented.
   */
  transcript?: string;
  transcriptProvenance?: Provenance;
  summary?: string;
  summaryProvenance?: Provenance;
  poster?: ImageAsset;
  durationSeconds?: number;
  productId?: string;
  date?: string;
  relatedReviewIds?: string[];
  provenance: Provenance;
}

/* ------------------------------------------------------------------ */
/* Metrics                                                             */
/* ------------------------------------------------------------------ */

export type MetricIcon =
  | "star"
  | "shield"
  | "wrench"
  | "mail"
  | "building"
  | "lock";

export interface TrustMetric {
  id: string;
  label: string;
  /**
   * The headline figure. `null` renders as an explicit "not yet
   * published" rather than dropping the card — a reader learning the
   * warranty period is unpublished is better served than one who never
   * sees the question raised.
   *
   * Supports `{average}`, `{total}`, `{positiveShare}` tokens so the
   * three real figures stay tied to the review data.
   */
  value: string | null;
  detail: string;
  icon: MetricIcon;
  provenance: Provenance;
  note?: string;
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type FaqCategory =
  | "buying"
  | "using"
  | "compatibility"
  | "returns"
  | "privacy";

export interface FaqItem {
  id: string;
  question: string;
  /** Plain text. Used verbatim in FAQPage structured data. */
  answer: string;
  bullets?: string[];
  footnote?: string;
  category: FaqCategory;
  provenance: Provenance;
}

export interface FaqCategoryOption {
  id: FaqCategory | "all";
  label: string;
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export interface GalleryItem {
  id: string;
  image: ImageAsset;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}

/* ------------------------------------------------------------------ */
/* Page composition                                                    */
/* ------------------------------------------------------------------ */

/** Standard heading block used at the top of every section. */
export interface SectionHeading {
  eyebrow?: string;
  title: string;
  lede?: string;
}

export interface CtaLink {
  label: string;
  href: string;
  external?: boolean;
}

/** Opening block of every page except the homepage. */
export interface PageIntro {
  eyebrow?: string;
  title: string;
  lede?: string;
  breadcrumbLabel: string;
}

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */

export interface PageSeo {
  /** Route path, used for canonical and Open Graph URLs. */
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article" | "video.other";
}

export interface SeoContent {
  /** `%s` is replaced by the page title. */
  titleTemplate: string;
  defaultTitle: string;
  description: string;
  keywordsCategory: string;
  pages: {
    home: PageSeo;
    reviews: PageSeo;
    videos: PageSeo;
    contact: PageSeo;
    privacy: PageSeo;
    terms: PageSeo;
    accessibility: PageSeo;
  };
  /** Templates for pages generated from data. `{token}` substitution. */
  dynamic: {
    reviewTitle: string;
    reviewPlaceholderTitle: string;
    reviewNotFoundTitle: string;
    videoNotFoundTitle: string;
    videoDescription: string;
  };
  openGraph: {
    imageAlt: string;
    /** Copy rendered into the generated share card. */
    card: {
      headline: string;
      description: string;
      averageLabel: string;
      positiveLabel: string;
      platformCredit: string;
    };
  };
}

/* ------------------------------------------------------------------ */
/* Long-form pages                                                     */
/* ------------------------------------------------------------------ */

export interface LegalPageContent {
  intro: PageIntro;
  /** Optional banner above the prose, e.g. a draft warning. */
  notice?: {
    provenance: Exclude<Provenance, "supplied">;
    text: string;
  };
  blocks: RichBlock[];
}

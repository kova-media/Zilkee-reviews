import type { VideoTestimonial } from "./types";

/**
 * Customer video testimonials.
 *
 * Recordings published by Zilkee and served from Zilkee's CDN. Names are
 * as Zilkee publishes them beside each video; the storefront supplies no
 * title, date or product for these, so those fields are absent.
 *
 * Files run 8-168 MB, so they stream from the CDN rather than being
 * self-hosted, and the player only requests one after a visitor presses
 * play.
 */

const CDN = "https://cdn.shopify.com/videos/c/o/v";

/** Zilkee's own label beside every testimonial on the storefront. */
const ROLE = "Zilkee Customer";

interface Source {
  slug: string;
  author: string;
  file: string;
  /** Where on zilkee.com this testimonial is published. */
  publishedOn: string[];
}

const sources: Source[] = [
  {
    slug: "tim-mccann",
    author: "Tim McCann",
    file: "da4e49a3b5564a91bcf78c1e16202718",
    publishedOn: ["homepage", "product page"],
  },
  {
    slug: "roberto-esposito",
    author: "Roberto Esposito",
    file: "3c3206de8411488da161a035205dd423",
    publishedOn: ["homepage", "product page"],
  },
  {
    slug: "rick-reeves",
    author: "Rick Reeves",
    file: "6da195644f574b9fa3782f62a4a248a2",
    publishedOn: ["homepage", "product page"],
  },
  {
    slug: "john-tardiff",
    author: "John Tardiff",
    file: "795b272ab77a4e4aa1b24596e98f5f9c",
    publishedOn: ["homepage"],
  },
  {
    slug: "dane-graves",
    author: "Dane Graves",
    file: "d08ea023e37e4b7f90d52226563162d9",
    publishedOn: ["product page"],
  },
];

export const videos: VideoTestimonial[] = sources.map((source) => ({
  id: `v-${source.slug}`,
  slug: source.slug,
  author: source.author,
  role: ROLE,
  // Zilkee publishes no title for these, so the customer's name is the
  // heading rather than a headline written for them.
  title: source.author,
  src: `${CDN}/${source.file}.mp4`,
  // Every testimonial is filmed vertically.
  aspect: "portrait",
  publishedOn: source.publishedOn,
  provenance: "supplied",
}));

export const featuredVideos: VideoTestimonial[] = videos;

/* ------------------------------------------------------------------ */
/* UI copy                                                             */
/* ------------------------------------------------------------------ */

export const videoCardCopy = {
  playLabel: "Play the video testimonial from {author}",
  playerLabel: "Video testimonial from {author}",
  unsupported: "Your browser cannot play this video.",
} as const;

export const videoGalleryCopy = {
  filterGroupLabel: "Filter testimonials by product",
  allProducts: "All products",
  resultCount: "Showing {shown} of {total} testimonials",
} as const;

export const videoDetailCopy = {
  eyebrow: "Video testimonial",
  backToGallery: "All testimonials",
  relatedHeading: "Related written reviews",
} as const;

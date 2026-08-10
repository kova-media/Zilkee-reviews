import type { VideoTestimonial } from "./types";

/**
 * Customer video testimonials.
 *
 * All five are real recordings already published by Zilkee and served
 * from Zilkee's own Shopify CDN. Names are exactly as Zilkee publishes
 * them beside each video on zilkee.com; the storefront labels every one
 * "Zilkee Customer" and supplies no title, date or product, so none is
 * invented here.
 *
 * Four appear in the homepage carousel and four on the product page,
 * overlapping on three — Dane Graves appears only on the product page and
 * John Tardiff only on the homepage, which is why the full set is five.
 *
 * The files are streamed from the CDN rather than self-hosted: they run
 * 8–168 MB each, and the player only requests one after the visitor
 * presses play, so no third-party request is made on page load.
 *
 * Not available, and therefore not fabricated:
 *  - transcripts (no speech-to-text tooling is available in this project)
 *  - summaries (nobody has watched them; a summary from a name alone
 *    would be invention)
 *  - poster frames (the storefront ships `poster=""`; no frame exists,
 *    and none can be extracted without ffmpeg)
 *  - recording dates and per-video product attribution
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
  /** Stated once per video rather than implied by an empty section. */
  noTranscript:
    "No transcript yet. These testimonials have not been transcribed, and no summary has been written from a customer’s name alone.",
  publishedOnLabel: "Published on Zilkee’s {places}",
} as const;

export const videoGalleryCopy = {
  filterGroupLabel: "Filter testimonials by product",
  allProducts: "All products",
  resultCount: "Showing {shown} of {total} testimonials",
} as const;

export const videoDetailCopy = {
  eyebrow: "Video testimonial",
  transcriptHeading: "Transcript",
  backToGallery: "All testimonials",
  relatedHeading: "Related written reviews",
} as const;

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
  /**
   * Poster frame, in seconds into the recording. Zilkee publishes none
   * (the storefront ships `poster=""`), so each one is a still lifted
   * from the recording itself — see the note above `posterFor`.
   */
  poster: { file: string; width: number; height: number; atSecond: number };
}

const sources: Source[] = [
  {
    slug: "tim-mccann",
    author: "Tim McCann",
    file: "da4e49a3b5564a91bcf78c1e16202718",
    publishedOn: ["homepage", "product page"],
    poster: {
      file: "tim-mccann.jpg",
      width: 720,
      height: 1280,
      atSecond: 2,
    },
  },
  {
    slug: "roberto-esposito",
    author: "Roberto Esposito",
    file: "3c3206de8411488da161a035205dd423",
    publishedOn: ["homepage", "product page"],
    poster: {
      file: "roberto-esposito.jpg",
      width: 720,
      height: 1280,
      atSecond: 2,
    },
  },
  {
    slug: "rick-reeves",
    author: "Rick Reeves",
    file: "6da195644f574b9fa3782f62a4a248a2",
    publishedOn: ["homepage", "product page"],
    poster: {
      file: "rick-reeves.jpg",
      width: 720,
      height: 1280,
      atSecond: 8,
    },
  },
  {
    slug: "john-tardiff",
    author: "John Tardiff",
    file: "795b272ab77a4e4aa1b24596e98f5f9c",
    publishedOn: ["homepage"],
    poster: {
      file: "john-tardiff.jpg",
      width: 720,
      height: 1280,
      atSecond: 8,
    },
  },
  {
    slug: "dane-graves",
    author: "Dane Graves",
    file: "d08ea023e37e4b7f90d52226563162d9",
    publishedOn: ["product page"],
    // Filmed vertically but delivered inside a 640×480 frame with dark
    // pillarbox bars, so this still is the centre column of that frame —
    // the bars cropped away, nothing else altered.
    poster: {
      file: "dane-graves.jpg",
      width: 270,
      height: 480,
      atSecond: 2,
    },
  },
];

/**
 * Poster frames.
 *
 * Zilkee ships no poster for any testimonial, so rather than show five
 * identical black panels each still is a frame lifted from the recording
 * itself — a real frame of the real customer, at the second recorded in
 * `atSecond`. Nothing is composited, retouched or generated; the files
 * live in `public/video-posters/`.
 */
const POSTERS = "/video-posters";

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
  poster: {
    src: `${POSTERS}/${source.poster.file}`,
    alt: `${source.author}, speaking to camera in their video testimonial`,
    width: source.poster.width,
    height: source.poster.height,
    provenance: "supplied",
  },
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

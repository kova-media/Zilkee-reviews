import { galleryCopy } from "@content/gallery";
import { reviewsWithPhotos } from "@/lib/reviews";
import { interpolate } from "@/lib/interpolate";

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** The review this photograph was attached to. */
  reviewSlug: string;
  rating: number;
}

/**
 * The gallery is a projection of the review archive, not a separate
 * collection: every tile is a photograph a customer attached to a review,
 * and it links back to that review. Aspect ratios come from the files
 * themselves so nothing is cropped to a grid.
 */
export const galleryPhotos: GalleryPhoto[] = reviewsWithPhotos.flatMap(
  (review) =>
    (review.photos ?? []).map((photo, index) => ({
      id: `${review.id}-${index}`,
      src: photo.src,
      width: photo.width,
      height: photo.height,
      alt: interpolate(galleryCopy.photoAlt, { author: review.author }),
      caption: interpolate(galleryCopy.caption, { author: review.author }),
      reviewSlug: review.slug,
      rating: review.rating,
    })),
);

export const galleryDisclosure = interpolate(galleryCopy.disclosure, {
  photos: galleryPhotos.length,
  reviews: reviewsWithPhotos.length,
});

/**
 * The homepage selection.
 *
 * A short, hand-checked set rather than the whole archive: the full 38
 * made the landing page scroll far longer than the section warranted.
 * Chosen for resolution, for showing three different products, and for
 * covering distinct moments — unboxing, in use, held, what arrived in the
 * box, and the customer themselves — rather than repeating one framing.
 * The rest stay in the data and remain on /reviews.
 *
 * Identified by photo `src` so the list survives re-imports: review IDs
 * are stable, but ordering and slugs are regenerated each time.
 */
const HOMEPAGE_SELECTION: readonly string[] = [
  "/review-photos/918bf9da-1.jpg", // converter wired to a bare WD drive, on carpet
  "/review-photos/b565c3df-1.png", // unboxing at a desk, laptop and monitor behind
  "/review-photos/f7827900-2.jpg", // PC-to-PC Dual Link, blue LED display lit
  "/review-photos/ff933ccb-1.png", // wired to a drive with the Molex power lead
  "/review-photos/014f8737-1.png", // customer holding the converter
  "/review-photos/ac919ecf-1.png", // held up in a living room
  "/review-photos/5807f111-1.jpg", // everything that arrived, laid out
];

const bySrc = new Map(galleryPhotos.map((photo) => [photo.src, photo]));

export const homepageGalleryPhotos: GalleryPhoto[] = HOMEPAGE_SELECTION.map(
  (src) => bySrc.get(src),
).filter((photo): photo is GalleryPhoto => photo !== undefined);

export const homepageGalleryDisclosure = interpolate(
  galleryCopy.homepageDisclosure,
  { shown: homepageGalleryPhotos.length, total: galleryPhotos.length },
);

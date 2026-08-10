/**
 * Customer photo gallery.
 *
 * Built in `src/lib/gallery.ts` from the photographs customers attached
 * to their Judge.me reviews; each tile links to the review it came from.
 */
export const galleryCopy = {
  /** `{photos}` and `{reviews}` substituted. */
  disclosure:
    "{photos} photographs from {reviews} customer reviews.",

  /**
   * The homepage shows a short, deliberately varied selection rather than
   * the whole set. `{shown}` and `{total}` are substituted.
   */
  homepageDisclosure: "Photographs customers attached to their reviews.",
  viewAll: "View all customer photos",
  /** Where the link goes: the archive, pre-filtered to reviews with photos. */
  viewAllHref: "/reviews?photos=1",
  /** `{author}` substituted — the only alt text the source supports. */
  photoAlt: "Photograph from {author}’s review of a Zilkee product",
  /** `{author}` substituted. */
  caption: "{author}",
  viewReview: "Read this review",
} as const;

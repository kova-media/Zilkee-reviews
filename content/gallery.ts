/**
 * Customer photo gallery.
 *
 * There is nothing to author here. The gallery is built in
 * `src/lib/gallery.ts` from the photographs customers actually attached
 * to their Judge.me reviews, so every tile is a real image tied to a
 * real review, and clicking one leads to the review it came from.
 *
 * No stock photography is used, and no tile exists without a photograph
 * behind it.
 */
export const galleryCopy = {
  /** `{photos}` and `{reviews}` substituted. */
  disclosure:
    "{photos} photographs, attached by {reviews} customers to their own reviews. Each one links to the review it came from. Nothing here is stock photography.",

  /**
   * The homepage shows a short, deliberately varied selection rather than
   * the whole set. `{shown}` and `{total}` are substituted.
   */
  homepageDisclosure:
    "{shown} of the {total} photographs customers attached to their own reviews. Each links to the review it came from; none is stock photography.",
  viewAll: "View all customer photos",
  /** Where the link goes: the archive, pre-filtered to reviews with photos. */
  viewAllHref: "/reviews?photos=1",
  /** `{author}` substituted — the only alt text the source supports. */
  photoAlt: "Photograph attached to {author}’s review of a Zilkee product",
  /** `{author}` substituted. */
  caption: "{author}",
  viewReview: "Read this review",
} as const;

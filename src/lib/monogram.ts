/**
 * The "ZR" monogram, shared by the favicon and the home-screen icon.
 *
 * Drawn as paths rather than set as text: `ImageResponse` only carries a
 * regular-weight fallback face, so real type would render too light to
 * survive a 16px browser tab. The letterforms are geometric and sit on a
 * 87 × 52 grid, the Z occupying 0–40 and the R starting at 47.5.
 *
 * Two letters rather than one, and no brand green: the mark must not read
 * as Zilkee's own standalone "Z", and #40ac12 does not hold on white at
 * this size.
 */

/** Ink and muted grey, the same split as the wordmark in the header. */
export const MONOGRAM_INK = "#030712";
export const MONOGRAM_MUTED = "#6a7282";

export const MONOGRAM_VIEWBOX = "0 0 87 52";
/** Aspect of the grid above, for sizing the drawn mark. */
export const MONOGRAM_RATIO = 52 / 87;

export const MONOGRAM_Z = "M0 0H40V11L14.5 41H40V52H0V41L25.5 11H0V0Z";

/** Offset applied to the R so it clears the Z. */
export const MONOGRAM_R_X = 47.5;

/** Two subpaths — the letter and its counter — filled `evenodd`. */
export const MONOGRAM_R =
  "M0 0H21.5C31.2 0 38.5 6 38.5 14.3C38.5 20.2 34.9 25.1 29.8 27.3L39.5 52H26.6L18.7 29.4H12V52H0V0Z" +
  "M12 10.8V19.4H20.6C23.6 19.4 25.8 17.6 25.8 15.1C25.8 12.6 23.6 10.8 20.6 10.8H12Z";

/**
 * The way back to the product.
 *
 * A visitor who has read the evidence should not have to go hunting for
 * the thing it is about, so this band sits at the foot of every page.
 * It is a signpost, not a sales pitch: no price, no urgency, no claim —
 * the reviews above it are the argument.
 *
 * `productId` points at a record in the catalogue rather than repeating
 * its name or URL here, so the title and the destination cannot drift
 * from the product data. `{product}` is substituted with its short name;
 * `src/lib/product-cta.ts` does the resolving.
 */
export const productCta = {
  /** Resolved against `content/data/products.json`. */
  productId: "zilkee-lost-file-recovery-pro",

  eyebrow: "The product",
  body: "Sold on Zilkee’s own store. This site publishes the reviews; it does not sell anything.",
  actionLabel: "View {product}",
  /** Announced to screen readers on the outbound link. */
  actionHint: "Opens zilkee.com",
} as const;

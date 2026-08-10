import productsData from "./data/products.json";
import type { Product } from "./types";

/**
 * Products, derived from the imported review archive rather than
 * maintained by hand — every entry here is a product that actually has
 * reviews, and the list cannot fall out of step with the archive.
 *
 * Retired storefront names ("Ultra Recovery Converter", "Hard Drive
 * Converter") and discount/upsell/locale duplicates of the same product
 * are consolidated onto one canonical entry, so a product's evidence is
 * not split across several filters. The name a review was originally
 * published under is preserved on the review itself.
 */
export const products: Product[] = productsData as Product[];

/** Shown where a product cannot be resolved. */
export const unknownProductLabel = "Unknown product";

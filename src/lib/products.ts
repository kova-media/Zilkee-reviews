import { products, unknownProductLabel } from "@content/products";
import type { Product } from "@content/types";

/** Lookups over the product catalogue. Data lives in the content layer. */

const byId: ReadonlyMap<string, Product> = new Map(
  products.map((product) => [product.id, product]),
);

export function getProduct(id: string): Product | undefined {
  return byId.get(id);
}

export function productName(id: string): string {
  return byId.get(id)?.shortName ?? unknownProductLabel;
}

export { products };

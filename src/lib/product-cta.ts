import { productCta } from "@content/product-cta";
import { getProduct } from "@/lib/products";
import { interpolate } from "@/lib/interpolate";

/**
 * Resolves the footer product band against the catalogue.
 *
 * The name and the destination both come from the product record, so the
 * band cannot advertise a product name or URL that the archive does not
 * carry. If the record has no storefront URL the band resolves to `null`
 * and simply does not render — better than linking somewhere invented.
 */
export interface ResolvedProductCta {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  label: string;
  hint: string;
}

function resolve(): ResolvedProductCta | null {
  const product = getProduct(productCta.productId);
  if (!product?.url) return null;

  return {
    eyebrow: productCta.eyebrow,
    title: product.name,
    body: productCta.body,
    href: product.url,
    label: interpolate(productCta.actionLabel, { product: product.shortName }),
    hint: productCta.actionHint,
  };
}

export const resolvedProductCta = resolve();

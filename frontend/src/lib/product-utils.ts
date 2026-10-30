// Pure helpers on a Product. Unlike lib/products.ts, this file never imports data.ts,
// so Client Components (cart, search) can use it without shipping the mock catalog.
import type { Product } from "@/data/products/types"

/** What the customer pays: the discounted price when there is one. */
export function getFinalPrice(product: Product) {
  return product.discountedPrice ?? product.price
}

/** The primary image, or the first one (the API sorts media by sortOrder). */
export function getPrimaryImage(product: Product) {
  const item = product.media.find((m) => m.isPrimary) ?? product.media[0]
  return item ? { url: item.media.url, alt: item.media.alt ?? product.name } : null
}

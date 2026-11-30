// Pure helpers on a Product. Unlike lib/products.ts, this file never imports data.ts,
// so Client Components (cart, search) can use it without shipping the mock catalog.
import type { Product, ProductVariant } from "@/data/products/types"
import type { CartLine } from "@/store/use-cart-store"

/** What the customer pays: the discounted price when there is one. */
export function getFinalPrice(product: Product) {
  return product.discountedPrice ?? product.price
}

/** Whole-number "% off" for the price row, or null when the product isn't on sale. */
export function getDiscountPercent(product: Product) {
  if (!product.discountAmount || product.price <= 0) return null
  return Math.round((product.discountAmount / product.price) * 100)
}

/** The primary image, or the first one (the API sorts media by sortOrder). */
export function getPrimaryImage(product: Product) {
  const item = product.media.find((m) => m.isPrimary) ?? product.media[0]
  return item ? { url: item.media.url, alt: item.media.alt ?? product.name } : null
}

/** Each color once, in the order the variants list them (one variant per color × size). */
export function getColorOptions(product: Product) {
  const seen = new Map<string, string>()
  for (const v of product.variants ?? []) {
    if (!seen.has(v.color)) seen.set(v.color, v.colorHex)
  }
  return [...seen].map(([name, hex]) => ({ name, hex }))
}

/**
 * True when the customer has to choose something before buying: a size (clothing) or one of
 * several colors (the jhumkas). Product cards only offer quick add when this is false.
 */
export function needsOptionChoice(product: Product) {
  const variants = product.variants ?? []
  return variants.some((v) => v.size !== null) || getColorOptions(product).length > 1
}

/** True when nothing can be bought: every variant (or the product itself) is out of stock. */
export function isSoldOut(product: Product) {
  return product.variants?.length ? product.variants.every((v) => v.stock <= 0) : product.stock <= 0
}

/**
 * The cart line for one variant (or the product itself when it has no variants).
 * Built where the product is known, the server for product cards, and passed to the client
 * button as a small plain object instead of the whole Product.
 */
export function buildCartLine(product: Product, variant: ProductVariant | null): Omit<CartLine, "qty"> {
  return {
    productId: product.id,
    variantId: variant?.id ?? null,
    name: product.name,
    slug: product.slug,
    image: getPrimaryImage(product)?.url ?? "",
    size: variant?.size ?? null,
    color: variant?.color ?? null,
    unitPrice: getFinalPrice(product),
    stock: variant?.stock ?? product.stock,
  }
}

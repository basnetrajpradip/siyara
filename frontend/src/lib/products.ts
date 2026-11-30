// The only file that knows where products come from. Today: data.ts. Later: services/productService.ts.
// The getters are async already, so pages `await` them today and won't change when they start fetching.
import { cache } from "react"
import { categories } from "@/data/categories/data"
import { products } from "@/data/products/data"
import type { Product } from "@/data/products/types"
import type { ProductCollection, ProductQuery, ProductSort } from "@/lib/product-query"
import { getFinalPrice } from "@/lib/product-utils"

/** A product counts as a new arrival for this many days after it's added (or while badged "new"). */
const NEW_ARRIVAL_DAYS = 30

const byNewest = (a: Product, b: Product) => b.createdAt.localeCompare(a.createdAt)

const sorters: Record<ProductSort, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b),
  newest: byNewest,
  "price-asc": (a, b) => getFinalPrice(a) - getFinalPrice(b),
  "price-desc": (a, b) => getFinalPrice(b) - getFinalPrice(a),
  rating: (a, b) => (b.avgRating ?? 0) - (a.avgRating ?? 0) || (b.reviewCount ?? 0) - (a.reviewCount ?? 0),
}

// Collections are filters, not categories (backend wish list: an `isNew` flag + "has discount").
const inCollection: Record<ProductCollection, (p: Product, now: number) => boolean> = {
  "new-arrivals": (p, now) => p.badge === "new" || now - new Date(p.createdAt).getTime() <= NEW_ARRIVAL_DAYS * 86_400_000,
  sale: (p) => (p.discountAmount ?? 0) > 0,
}

/** Case-insensitive match on name, category and fabric: the same rule for the dialog and /products?q=. */
function matchesQuery(product: Product, needle: string) {
  return [product.name, product.category.name, product.fabric].some((field) => field?.toLowerCase().includes(needle))
}

/**
 * Filters and sorts in memory today. Later this calls the list endpoint with the same params
 * as query strings (`?category=sarees&sort=price-asc`), and the pages calling it don't change.
 */
export async function getProducts(query: Partial<ProductQuery> = {}): Promise<Product[]> {
  let result = products.filter((p) => p.isActive)

  if (query.category) {
    // A parent slug ("sarees") includes its children ("silk-sarees"), like the nav dropdowns.
    const category = categories.find((c) => c.slug === query.category)
    result = category ? result.filter((p) => p.category.id === category.id || p.category.parentId === category.id) : []
  }

  if (query.collection) {
    const now = Date.now()
    const test = inCollection[query.collection]
    result = result.filter((p) => test(p, now))
  }

  const needle = query.q?.trim().toLowerCase()
  if (needle) result = result.filter((p) => matchesQuery(p, needle))

  return [...result].sort(sorters[query.sort ?? "featured"])
}

/**
 * Returns null (not undefined, not a throw) so a page can call notFound().
 *
 * Wrapped in React's cache(): the product page calls this twice per request, once in
 * generateMetadata and once in the page. cache() makes the second call reuse the first result,
 * so when this becomes a real fetch the API is hit once, not twice.
 */
export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
  return products.find((p) => p.slug === slug && p.isActive) ?? null
})

/** For the wishlist: the products behind a list of ids, in the order the ids were given. */
export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const byId = new Map(products.filter((p) => p.isActive).map((p) => [p.id, p]))
  return ids.flatMap((id) => byId.get(id) ?? [])
}

/** Newest first. Later: the list endpoint with `sort=newest&limit=` (backend wish list). */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  return (await getProducts({ sort: "newest" })).slice(0, limit)
}

/** Others from the same top-level category, for "You may also like" on the product page. */
export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const topLevelId = product.category.parentId ?? product.category.id
  const topLevel = categories.find((c) => c.id === topLevelId)
  const sameCategory = await getProducts({ category: topLevel?.slug })
  return sameCategory.filter((p) => p.id !== product.id).slice(0, limit)
}

/**
 * For the search dialog. An empty query returns the newest products as suggestions.
 * Later this becomes a call to the search endpoint (backend wish list).
 */
export async function searchProducts(query: string, limit = 6): Promise<Product[]> {
  const q = query.trim()
  return (await getProducts(q ? { q, sort: "featured" } : { sort: "newest" })).slice(0, limit)
}

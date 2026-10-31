// The only file that knows where products come from. Today: data.ts. Later: services/productService.ts.
// The getters are async already, so pages `await` them today and won't change when they start fetching.
import { products } from "@/data/products/data"
import type { Product } from "@/data/products/types"

export async function getProducts(): Promise<Product[]> {
  return products.filter((p) => p.isActive)
}

/** Returns null (not undefined, not a throw) so a page can call notFound(). */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug && p.isActive) ?? null
}

/** Newest first. Later: the list endpoint with `sort=newest&limit=` (backend wish list). */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  const all = await getProducts()
  return [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit)
}

/**
 * Case-insensitive match on name, category and fabric. An empty query returns the newest
 * products as suggestions. Later this becomes a call to the search endpoint (backend wish list).
 */
export async function searchProducts(query: string, limit = 6): Promise<Product[]> {
  const all = await getProducts()
  const needle = query.trim().toLowerCase()

  if (!needle) {
    return [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit)
  }

  return all
    .filter((p) => [p.name, p.category.name, p.fabric].some((field) => field?.toLowerCase().includes(needle)))
    .slice(0, limit)
}

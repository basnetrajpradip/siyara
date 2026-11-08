// The /products URL contract: which query params exist, their allowed values, and how to build
// a link that changes one of them. Pure functions with no data import, so both the server page
// and the client sort <select> can use it (unlike lib/products.ts, which pulls in data.ts).

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
] as const

export type ProductSort = (typeof SORT_OPTIONS)[number]["value"]
export const DEFAULT_SORT: ProductSort = "featured"

export const COLLECTIONS = {
  "new-arrivals": "New Arrivals",
  sale: "Sale",
} as const

export type ProductCollection = keyof typeof COLLECTIONS

/** What /products?category=sarees&collection=sale&sort=price-asc&q=silk asks for. */
export type ProductQuery = {
  /** a top-level or child category slug */
  category?: string
  collection?: ProductCollection
  sort: ProductSort
  /** free-text search, the same matching as the search dialog */
  q?: string
}

/** What Next.js passes as `searchParams`: a param can repeat (?a=1&a=2), so it may be an array. */
export type RawSearchParams = Record<string, string | string[] | undefined>

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.trim() || undefined

/**
 * URL params are user input: anyone can type ?sort=banana. Unknown values fall back to the
 * defaults instead of throwing, so a bad link still shows products.
 */
export function parseProductQuery(params: RawSearchParams): ProductQuery {
  const sort = first(params.sort)
  const collection = first(params.collection)

  return {
    category: first(params.category),
    collection: collection && collection in COLLECTIONS ? (collection as ProductCollection) : undefined,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as ProductSort) : DEFAULT_SORT,
    q: first(params.q)?.slice(0, 100),
  }
}

/**
 * A /products link with some params changed. `undefined` removes a param, and defaults are left
 * out, so the filters produce clean, shareable URLs (/products?category=sarees, not …&sort=featured).
 */
export function productsHref(current: ProductQuery, patch: Partial<ProductQuery>) {
  const next = { ...current, ...patch }
  const params = new URLSearchParams()
  if (next.category) params.set("category", next.category)
  if (next.collection) params.set("collection", next.collection)
  if (next.q) params.set("q", next.q)
  if (next.sort !== DEFAULT_SORT) params.set("sort", next.sort)
  const qs = params.toString()
  return qs ? `/products?${qs}` : "/products"
}

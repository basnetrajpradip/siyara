import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { SearchX } from "lucide-react"
import { Container } from "@/components/layout/container"
import { ProductCard } from "@/components/products/product-card"
import { ProductGrid } from "@/components/products/product-grid"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import type { Category } from "@/data/categories/types"
import { getCategories, getCategoryBySlug } from "@/lib/categories"
import {
  COLLECTIONS,
  parseProductQuery,
  productsHref,
  type ProductQuery,
  type RawSearchParams,
} from "@/lib/product-query"
import { getProducts } from "@/lib/products"
import { ProductFilters } from "./_components/product-filters"
import { SortSelect } from "./_components/sort-select"

type ProductsPageProps = {
  // In Next 16, searchParams is a Promise: the page awaits it. Reading it makes this route
  // dynamic (rendered per request), because the params aren't known at build time.
  searchParams: Promise<RawSearchParams>
}

/** "Sarees", "Sale", "Search results for “silk”"… one heading for whatever the URL asks for. */
function describe(query: ProductQuery, category: Category | null) {
  if (query.q) return { title: `Results for “${query.q}”` }
  if (category && query.collection) return { title: `${category.name}: ${COLLECTIONS[query.collection]}` }
  if (category) return { title: category.name }
  if (query.collection) return { title: COLLECTIONS[query.collection] }
  return { title: "All products" }
}

// generateMetadata gets the same props as the page, so each filtered URL gets its own <title>.
export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const query = parseProductQuery(await searchParams)
  const category = query.category ? await getCategoryBySlug(query.category) : null
  const { title } = describe(query, category)
  return {
    // layout.tsx's template turns this into "Sarees | Siyara"
    title,
    description: `Shop ${title.toLowerCase()} online in Nepal at Siyara.`,
    // the plain list is the canonical page; search results shouldn't be indexed
    robots: query.q ? { index: false } : undefined,
  }
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const query = parseProductQuery(await searchParams)
  // Independent fetches start together instead of one after the other.
  const [products, categories] = await Promise.all([getProducts(query), getCategories({ includeChildren: true })])
  const category = categories.find((c) => c.slug === query.category) ?? null

  // An unknown slug (an old link, a typo) would show "All Products · 0 products". Send the
  // visitor to the same URL without it instead. redirect() throws, so nothing below runs.
  if (query.category && !category) redirect(productsHref(query, { category: undefined }))

  const { title } = describe(query, category)

  return (
    <main className="pt-8 pb-16 lg:pt-12 lg:pb-24">
      <Container>
        <header>
          <h1 className="text-h2 font-medium text-brand-800 sm:text-h1">{title}</h1>
        </header>

        <div className="mt-6">
          <ProductFilters query={query} categories={categories} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          {/* role="status": when a filter changes, screen readers hear the new count */}
          <p role="status" className="text-body-sm text-text-secondary">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
          <SortSelect value={query.sort} />
        </div>

        {/* Cards use <h3> for product names; this keeps the outline h1 → h2 → h3 for screen readers. */}
        <h2 className="sr-only">Products</h2>
        {products.length > 0 ? (
          <ProductGrid className="mt-6">
            {products.map((product, i) => (
              // the first row can be the largest image on screen: let it load first
              <ProductCard key={product.id} product={product} preload={i < 2} />
            ))}
          </ProductGrid>
        ) : (
          <EmptyState
            className="mt-8 rounded-2xl border border-border-subtle"
            icon={SearchX}
            title="Nothing matches those filters"
            description={query.q ? "Try a shorter word, like “saree” or “kurti”." : "Try another category, or clear the filters."}
            actions={
              <Link href="/products" className={buttonVariants()}>
                See all products
              </Link>
            }
          />
        )}
      </Container>
    </main>
  )
}

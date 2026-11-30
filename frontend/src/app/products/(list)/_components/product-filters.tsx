import Link from "next/link"
import { X } from "lucide-react"
import type { Category } from "@/data/categories/types"
import { COLLECTIONS, productsHref, type ProductCollection, type ProductQuery } from "@/lib/product-query"
import { cn } from "@/lib/utils"

type ProductFiltersProps = {
  query: ProductQuery
  /** every category, top-level and children */
  categories: Category[]
}

// `relative`: the active collection pill holds an sr-only span (position: absolute). Without a
// positioned parent it escapes the scrolling row's clipping and widens the whole page on phones.
const pill =
  "relative inline-flex h-10 shrink-0 items-center rounded-full border px-4 text-body-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
const pillIdle = "border-border-subtle bg-surface-card text-text-secondary hover:border-brand-300 hover:text-brand-600"
const pillActive = "border-brand-600 bg-brand-600 text-white"

// Private to /products, so it lives in app/products/_components/ (the underscore keeps Next.js
// from treating the folder as a URL segment) and the page imports it relatively.
//
// A Server Component made of plain <Link>s, not client buttons: every filter is a real URL,
// so it works before JavaScript loads, can be opened in a new tab, and ships no JS. Only the
// sort <select> needs the browser (sort-select.tsx).
export function ProductFilters({ query, categories }: ProductFiltersProps) {
  const topLevel = categories.filter((c) => c.parentId === null)
  const selected = categories.find((c) => c.slug === query.category)
  // When a category or one of its children is selected, show that family's sub-categories.
  const parent = selected?.parentId ? categories.find((c) => c.id === selected.parentId) : selected
  const children = parent ? categories.filter((c) => c.parentId === parent.id) : []

  // Category links keep the other filters (sort, collection, search), so they combine.
  const categoryHref = (slug?: string) => productsHref(query, { category: slug })

  // The search term is the only filter without its own pill, so it gets a removable chip.
  const chips = query.q ? [{ label: `“${query.q}”`, href: productsHref(query, { q: undefined }) }] : []
  const collections = Object.entries(COLLECTIONS) as [ProductCollection, string][]

  return (
    <div className="space-y-3">
      <nav aria-label="Filter products">
        <ul className="edge-fade-x no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:mask-none">
          <li>
            <Link
              href={categoryHref(undefined)}
              aria-current={!query.category ? "page" : undefined}
              className={cn(pill, !query.category ? pillActive : pillIdle)}
            >
              All
            </Link>
          </li>
          {topLevel.map((c) => {
            const active = parent?.id === c.id
            return (
              <li key={c.id}>
                <Link
                  href={categoryHref(c.slug)}
                  aria-current={selected?.id === c.id ? "page" : active ? "true" : undefined}
                  className={cn(pill, active ? pillActive : pillIdle)}
                >
                  {c.name}
                </Link>
              </li>
            )
          })}
          {/* Collections combine with a category ("Sarees" + "Sale"), so they're toggles:
              clicking the active one removes it. aria-pressed isn't valid on links, so the
              state is in the link text for screen readers. */}
          <li aria-hidden="true" className="mx-1 w-px shrink-0 self-stretch bg-border-subtle" />
          {collections.map(([value, label]) => {
            const active = query.collection === value
            return (
              <li key={value}>
                <Link
                  href={productsHref(query, { collection: active ? undefined : value })}
                  className={cn(pill, active ? "border-brand-300 bg-blush-100 text-brand-700" : pillIdle)}
                >
                  {label}
                  {active && <X className="ml-1.5 size-3.5" aria-hidden="true" />}
                  {active && <span className="sr-only"> (selected, select to remove)</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {children.length > 0 && parent && (
        <nav aria-label={`${parent.name} styles`}>
          <ul className="edge-fade-x no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:mask-none">
            {children.map((c) => {
              const active = selected?.id === c.id
              return (
                <li key={c.id}>
                  <Link
                    // clicking the active child again goes back to the whole family
                    href={categoryHref(active ? parent.slug : c.slug)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      pill,
                      "h-9 text-caption",
                      active ? "border-brand-300 bg-blush-100 text-brand-700" : pillIdle,
                    )}
                  >
                    {c.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}

      {chips.length > 0 && (
        <ul aria-label="Active filters" className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <li key={chip.href}>
              <Link
                href={chip.href}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-blush-100 pr-2.5 pl-3.5 text-body-sm font-medium text-brand-700 transition-colors hover:bg-blush-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {chip.label}
                <X className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(remove filter)</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

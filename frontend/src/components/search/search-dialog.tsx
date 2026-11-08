"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Loader2, Search, X } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Stars } from "@/components/ui/stars"
import type { Product } from "@/data/products/types"
import { popularSearches } from "@/data/search/popular-searches"
import { useDebounce } from "@/hooks/useDebounce"
import { formatRs } from "@/lib/format"
import { getFinalPrice, getPrimaryImage } from "@/lib/product-utils"
import { cn } from "@/lib/utils"
import { useUiStore } from "@/store/use-ui-store"

/** Mounted once in app/layout.tsx, opened from the navbar search button. */
export function SearchDialog() {
  const open = useUiStore((s) => s.overlay === "search")
  const close = useUiStore((s) => s.close)
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      {/* Overrides the centered shadcn dialog: a panel that drops from the top, like the mockup */}
      <DialogContent
        showCloseButton={false}
        initialFocus={inputRef}
        className="top-0 max-h-[88dvh] max-w-2xl translate-y-0 gap-0 overflow-hidden rounded-t-none rounded-b-3xl bg-surface-card p-0 ring-0 shadow-2xl data-open:slide-in-from-top-4 sm:max-w-2xl"
      >
        <DialogTitle className="sr-only">Search products</DialogTitle>
        {/* The panel unmounts when the dialog closes, so the query resets on every open */}
        <SearchPanel inputRef={inputRef} onNavigate={close} />
      </DialogContent>
    </Dialog>
  )
}

type SearchResult = { query: string; products: Product[]; failed?: boolean }

function SearchPanel({
  inputRef,
  onNavigate,
}: {
  inputRef: React.RefObject<HTMLInputElement | null>
  onNavigate: () => void
}) {
  const [query, setQuery] = useState("")
  const debouncedQuery = useDebounce(query.trim(), 250)
  const [result, setResult] = useState<SearchResult | null>(null)

  // Fetch from our Route Handler (app/api/search/route.ts) whenever the debounced query changes.
  // The AbortController cancels the previous request, so a slow answer for "sar" can't
  // overwrite a newer one for "saree".
  useEffect(() => {
    const controller = new AbortController()

    fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Search failed (${res.status})`)
        return res.json() as Promise<Product[]>
      })
      .then((products) => setResult({ query: debouncedQuery, products }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return
        setResult({ query: debouncedQuery, products: [], failed: true })
      })

    return () => controller.abort()
  }, [debouncedQuery])

  // Derived, not stored: we're loading whenever the last answer is for a different query
  const loading = result?.query !== debouncedQuery
  const products = result?.products ?? []
  const isEmptyQuery = query.trim() === ""
  const router = useRouter()
  const resultsHref = `/products?q=${encodeURIComponent(query.trim())}`

  // Enter goes to the full results page. A <form role="search"> gives this for free (and
  // marks the landmark); preventDefault stops the browser's own full-page GET.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isEmptyQuery) return
    router.push(resultsHref)
    onNavigate()
  }

  return (
    <>
      <form role="search" onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-border-subtle px-5 py-3">
        {loading ? (
          <Loader2 className="size-5 shrink-0 animate-spin text-brand-600" aria-hidden="true" />
        ) : (
          <Search className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
        )}
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sarees, kurtis, lehengas…"
          aria-label="Search products"
          className="h-11 w-full bg-transparent text-body-lg text-text-primary outline-none placeholder:text-text-tertiary [&::-webkit-search-cancel-button]:hidden"
        />
        <DialogClose
          aria-label="Close search"
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "-mr-2")}
        >
          <X className="size-5" aria-hidden="true" />
        </DialogClose>
      </form>

      <div className="thin-scroll max-h-[70dvh] overflow-y-auto px-5 py-4">
        {isEmptyQuery && (
          <div className="mb-5">
            <p className="text-overline text-text-tertiary uppercase">Popular right now</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term)
                    inputRef.current?.focus()
                  }}
                  className="rounded-full border border-border-subtle bg-blush-50 px-4 py-2 text-body-sm text-text-secondary transition-colors hover:border-brand-300 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* aria-live: screen readers announce "3 results" as the user types */}
        <p aria-live="polite" className="text-overline text-text-tertiary uppercase">
          {result === null
            ? "Searching…"
            : isEmptyQuery
              ? "Suggested for you"
              : loading
                ? "Searching…"
                : `${products.length} result${products.length === 1 ? "" : "s"}`}
        </p>

        {result?.failed ? (
          <p className="py-8 text-center text-body-md text-text-secondary">
            Search isn&apos;t available right now. Please try again in a moment.
          </p>
        ) : !loading && products.length === 0 ? (
          <p className="py-8 text-center text-body-md text-text-secondary">
            No matches for &ldquo;{query.trim()}&rdquo;. Try &ldquo;saree&rdquo;, &ldquo;kurti&rdquo; or &ldquo;lehenga&rdquo;.
          </p>
        ) : (
          <>
            <ul className="mt-3 space-y-1">
              {products.map((product) => (
                <SearchResultItem key={product.id} product={product} onNavigate={onNavigate} />
              ))}
            </ul>
            {/* The dialog shows the first few matches; the page shows them all, with filters. */}
            {!isEmptyQuery && !loading && (
              <Link
                href={resultsHref}
                onClick={onNavigate}
                className={cn(buttonVariants({ variant: "outline" }), "mt-4 w-full")}
              >
                See all results for &ldquo;{query.trim()}&rdquo;
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </>
        )}
      </div>
    </>
  )
}

// A result links to the product page instead of the mockup's "Add" button: clothing needs a
// size, which is chosen on the product page.
function SearchResultItem({ product, onNavigate }: { product: Product; onNavigate: () => void }) {
  const image = getPrimaryImage(product)

  return (
    <li>
      <Link
        href={`/products/${product.slug}`}
        onClick={onNavigate}
        className="flex items-center gap-3.5 rounded-2xl p-2 text-text-primary transition-colors hover:bg-blush-50 focus-visible:bg-blush-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {image && (
          <Image
            src={image.url}
            alt=""
            width={56}
            height={64}
            className="h-16 w-14 shrink-0 rounded-xl object-cover object-top"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body-sm font-semibold">{product.name}</span>
          <span className="mt-0.5 flex items-center gap-2">
            {product.avgRating !== undefined && <Stars value={product.avgRating} />}
            <span className="text-caption text-text-primary">{formatRs(getFinalPrice(product))}</span>
            <span className="text-caption font-normal text-text-tertiary">· {product.category.name}</span>
          </span>
        </span>
      </Link>
    </li>
  )
}

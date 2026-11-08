"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { ProductCard } from "@/components/products/product-card"
import { ProductGrid } from "@/components/products/product-grid"
import { buttonVariants } from "@/components/ui/button"
import type { Product } from "@/data/products/types"
import { useHasMounted } from "@/hooks/use-has-mounted"
import { useWishlistStore } from "@/store/use-wishlist-store"

/** null = asked for, but no such product any more (so we don't ask again) */
type Fetched = { products: Map<string, Product | null>; failed: boolean }

// The store holds only ids, so the products come from GET /api/products?ids=… (a Route Handler).
//
// ProductCard is a Server Component elsewhere, yet it's imported here, in a Client Component.
// That works because it has no server-only code (no data.ts import, no async): it just becomes
// client code in this bundle. Its two islands (heart, add button) work the same either way.
export function WishlistView() {
  const hasMounted = useHasMounted()
  const ids = useWishlistStore((s) => s.ids)
  const [fetched, setFetched] = useState<Fetched>({ products: new Map(), failed: false })

  // Fetch only ids we don't have yet. Removing an item (the heart on a card) needs no request:
  // the list below is derived from the current ids, so the card disappears straight away.
  const missing = ids.filter((id) => !fetched.products.has(id))
  const missingKey = missing.join(",")

  useEffect(() => {
    if (!missingKey) return
    const controller = new AbortController()
    fetch(`/api/products?ids=${encodeURIComponent(missingKey)}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Wishlist failed (${res.status})`)
        return res.json() as Promise<Product[]>
      })
      .then((products) =>
        setFetched((prev) => {
          const next = new Map(prev.products)
          for (const id of missingKey.split(",")) next.set(id, null)
          for (const p of products) next.set(p.id, p)
          return { products: next, failed: false }
        }),
      )
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return
        setFetched((prev) => ({ ...prev, failed: true }))
      })
    return () => controller.abort()
  }, [missingKey])

  if (!hasMounted || (missing.length > 0 && !fetched.failed)) {
    return (
      <ProductGrid className="mt-8">
        {Array.from({ length: Math.max(1, Math.min(hasMounted ? ids.length : 4, 8)) }, (_, i) => (
          <div key={i} aria-hidden="true" className="aspect-3/5 animate-pulse rounded-2xl bg-blush-50 motion-reduce:animate-none" />
        ))}
      </ProductGrid>
    )
  }

  if (fetched.failed) {
    return <p className="mt-8 text-body-md text-text-secondary">We couldn&apos;t load your wishlist. Please refresh the page.</p>
  }

  // ids that no longer match a product (removed from the catalog) are skipped
  const products = ids.flatMap((id) => fetched.products.get(id) ?? [])

  if (products.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center rounded-3xl bg-blush-50 px-6 py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-white">
          <Heart className="size-7 text-brand-300" aria-hidden="true" />
        </span>
        <p className="mt-4 font-serif text-h4 text-text-primary">Nothing saved yet</p>
        <p className="mt-1 max-w-sm text-body-md text-text-secondary">
          Tap the heart on any piece you love and it&apos;ll wait for you here.
        </p>
        <Link href="/products" className={buttonVariants({ className: "mt-6" })}>
          Explore the collection
        </Link>
      </div>
    )
  }

  return (
    <>
      <p role="status" className="mt-2 text-body-md text-text-secondary">
        {products.length} saved {products.length === 1 ? "piece" : "pieces"}
      </p>
      <h2 className="sr-only">Saved products</h2>
      <ProductGrid className="mt-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductGrid>
    </>
  )
}

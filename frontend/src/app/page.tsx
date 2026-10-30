// Temporary Day 1 + Day 3 check: data flows page → lib getter → data.ts, never page → data.ts.
// Replaced by the real homepage sections on Day 4 (delete ./_components/day3-cart-check.tsx then).
import { formatRs } from "@/lib/format"
import { getFinalPrice, getPrimaryImage } from "@/lib/product-utils"
import { getProducts } from "@/lib/products"
import { Day3CartCheck } from "./_components/day3-cart-check"

export default async function Page() {
  const products = await getProducts()
  const [first] = products
  const variant = first?.variants?.find((v) => v.stock > 0)

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Day 1 foundation</p>
      <h1 className="mt-2">Siyara</h1>
      <p className="mt-4 text-body-lg text-text-secondary">
        {products.length} products loaded. First: <strong>{first?.name}</strong> at{" "}
        {formatRs(first ? getFinalPrice(first) : 0)}. Sample price: {formatRs(2450)}.
      </p>
      {first && (
        <Day3CartCheck
          line={{
            productId: first.id,
            variantId: variant?.id ?? null,
            name: first.name,
            slug: first.slug,
            image: getPrimaryImage(first)?.url ?? "",
            size: variant?.size ?? null,
            color: variant?.color ?? null,
            unitPrice: getFinalPrice(first),
          }}
        />
      )}
    </main>
  )
}

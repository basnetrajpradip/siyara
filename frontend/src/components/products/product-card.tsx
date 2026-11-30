import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Product, ProductBadge } from "@/data/products/types"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"
import {
  buildCartLine,
  getColorOptions,
  getDiscountPercent,
  getFinalPrice,
  getPrimaryImage,
  isSoldOut,
  needsOptionChoice,
} from "@/lib/product-utils"
import { AddToCartButton } from "./add-to-cart-button"
import { WishlistButton } from "./wishlist-button"

const badges: Record<ProductBadge, { label: string; tone: "success" | "gold" | "dark" }> = {
  new: { label: "New", tone: "success" },
  bestseller: { label: "Bestseller", tone: "gold" },
  limited: { label: "Limited", tone: "dark" },
}

/** Swatch dots shown before the rest collapse into "+N" */
const MAX_SWATCHES = 4

type ProductCardProps = {
  product: Product
  /** forwarded to next/image: true only for cards that can be the LCP element */
  preload?: boolean
}

// Server Component (no "use client"): name, image, price and swatches render to HTML on the
// server. Only the heart and the quick-add bag are client islands.
//
// The whole card is one link (to the product page), so there's no "Choose size" button on
// every card: sizes and colors are chosen on the product page. Quick add appears only for
// items with nothing to choose, so it can never pick a size or color for the shopper.
export function ProductCard({ product, preload = false }: ProductCardProps) {
  const href = `/products/${product.slug}`
  const image = getPrimaryImage(product)
  const percentOff = getDiscountPercent(product)
  const colors = getColorOptions(product)
  const soldOut = isSoldOut(product)
  const badge = product.badge ? badges[product.badge] : null
  const quickAdd = !soldOut && !needsOptionChoice(product)

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-blush-50">
        {image && (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            // What the browser should download at each width: 2 columns on phones, 3 from md,
            // 4 from xl (the 1280px container ÷ 4 ≈ 300px). Without it, `fill` assumes 100vw.
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
            preload={preload}
            className={cn(
              "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
              soldOut && "opacity-60 grayscale",
            )}
          />
        )}
        {soldOut ? (
          <Badge className="absolute top-2.5 left-2.5">Sold out</Badge>
        ) : (
          badge && (
            <Badge tone={badge.tone} className="absolute top-2.5 left-2.5">
              {badge.label}
            </Badge>
          )
        )}
        <WishlistButton productId={product.id} productName={product.name} className="absolute top-2 right-2 z-10" />
        {quickAdd && (
          <AddToCartButton line={buildCartLine(product, product.variants?.[0] ?? null)} className="absolute right-2 bottom-2 z-10" />
        )}
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <h3 className="font-sans text-body-md font-medium">
          {/* The one link in the card. Its ::after stretches over the whole card, so the image
              is clickable too without a second, duplicate link for keyboard users. The buttons
              sit above it with `relative z-10`. */}
          <Link
            href={href}
            className="line-clamp-2 text-text-primary underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-offset-2"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="text-body-md font-semibold text-text-primary">{formatRs(getFinalPrice(product))}</span>
          {percentOff !== null && (
            <>
              <span className="text-caption text-text-tertiary line-through">
                <span className="sr-only">Original price </span>
                {formatRs(product.price)}
              </span>
              <span className="text-caption font-semibold text-brand-600">{percentOff}% off</span>
            </>
          )}
        </p>

        {/* Colors on the left, rating on the right. mt-auto keeps this row aligned at the
            bottom of every card in a grid row, even when a name wraps to two lines. */}
        {(colors.length > 1 || product.avgRating !== undefined) && (
          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
            {colors.length > 1 ? (
              <p className="flex items-center gap-1">
                {colors.slice(0, MAX_SWATCHES).map((c) => (
                  <span
                    key={c.name}
                    aria-hidden="true"
                    className="size-3 rounded-full ring-1 ring-ink-900/10 ring-inset"
                    // colorHex is product data (the fabric's color), not a design token
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
                {colors.length > MAX_SWATCHES && (
                  <span className="ml-0.5 text-caption text-text-tertiary">+{colors.length - MAX_SWATCHES}</span>
                )}
                <span className="sr-only">
                  {colors.length} colors: {colors.map((c) => c.name).join(", ")}
                </span>
              </p>
            ) : (
              <span />
            )}
            {product.avgRating !== undefined && (
              <p className="flex items-center gap-1 text-caption text-text-secondary">
                <Star className="size-3 fill-gold-500 text-gold-500" aria-hidden="true" />
                <span className="sr-only">Rated </span>
                {product.avgRating.toFixed(1)}
                {product.reviewCount !== undefined && (
                  <span className="text-text-tertiary">
                    ({product.reviewCount}
                    <span className="sr-only"> reviews</span>)
                  </span>
                )}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

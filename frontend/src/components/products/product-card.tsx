import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Stars } from "@/components/ui/stars"
import type { Product, ProductBadge } from "@/data/products/types"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"
import {
  buildCartLine,
  getColorOptions,
  getDiscountPercent,
  getFinalPrice,
  getPrimaryImage,
  needsSizeChoice,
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

/** Shared by the "Choose size" link, the add button and "Sold out" so all three look the same. */
const action =
  "relative z-10 mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-brand-200 bg-blush-50 text-body-sm font-semibold text-brand-700 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98]"

type ProductCardProps = {
  product: Product
  /** forwarded to next/image: true only for cards that can be the LCP element */
  preload?: boolean
}

// Server Component (no "use client"): name, image, price and swatches render to HTML on the
// server. Only the heart and the "Add to bag" button are client islands.
export function ProductCard({ product, preload = false }: ProductCardProps) {
  const href = `/products/${product.slug}`
  const image = getPrimaryImage(product)
  const percentOff = getDiscountPercent(product)
  const colors = getColorOptions(product)
  const badge = product.badge ? badges[product.badge] : null

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-100 motion-reduce:hover:translate-y-0">
      <div className="relative aspect-3/4 overflow-hidden bg-blush-50">
        {image && (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            // What the browser should download at each width: 2 columns on phones, 3 from md,
            // 4 from xl (the 1280px container ÷ 4 ≈ 300px). Without it, `fill` assumes 100vw.
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
            preload={preload}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
        {badge && (
          <Badge tone={badge.tone} className="absolute top-2.5 left-2.5 shadow">
            {badge.label}
          </Badge>
        )}
        <WishlistButton productId={product.id} productName={product.name} className="absolute top-2.5 right-2.5 z-10" />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-overline text-text-tertiary uppercase">{product.category.name}</p>
        <h3 className="mt-1 font-sans text-body-md font-medium">
          {/* The one link in the card. Its ::after stretches over the whole card, so the image
              is clickable too without a second, duplicate link for keyboard users. The buttons
              sit above it with `relative z-10`. */}
          <Link
            href={href}
            className="line-clamp-2 text-text-primary transition-colors group-hover:text-brand-700 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {product.name}
          </Link>
        </h3>

        {product.avgRating !== undefined && (
          <div className="mt-1.5 flex items-center gap-1.5">
            <Stars value={product.avgRating} />
            {product.reviewCount !== undefined && (
              <span className="text-caption text-text-tertiary">
                ({product.reviewCount}
                <span className="sr-only"> reviews</span>)
              </span>
            )}
          </div>
        )}

        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span className="text-body-lg font-semibold text-text-primary">{formatRs(getFinalPrice(product))}</span>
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

        {/* Only when the data has more than one color: no hard-coded "3 shades". Display only,
            choosing a color happens on the product page. */}
        {colors.length > 1 && (
          <p className="mt-2 flex items-center gap-1.5">
            {colors.slice(0, MAX_SWATCHES).map((c) => (
              <span
                key={c.name}
                aria-hidden="true"
                className="size-3.5 rounded-full ring-1 ring-ink-900/10 ring-inset"
                // colorHex is product data (the fabric's color), not a design token
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="ml-1 text-caption text-text-tertiary">
              {colors.length > MAX_SWATCHES ? `+${colors.length - MAX_SWATCHES} colors` : `${colors.length} colors`}
            </span>
            <span className="sr-only">: {colors.map((c) => c.name).join(", ")}</span>
          </p>
        )}

        {/* mt-auto pins the action to the bottom, so buttons line up across a row */}
        <div className="mt-auto">
          <CardAction product={product} href={href} />
        </div>
      </div>
    </article>
  )
}

/** One primary action. The mockup also had a hover-only "Quick Add", which touch users never saw. */
function CardAction({ product, href }: { product: Product; href: string }) {
  if (needsSizeChoice(product)) {
    return (
      <Link href={href} className={action}>
        Choose size
        <ArrowRight className="size-4" aria-hidden="true" />
        <span className="sr-only">: {product.name}</span>
      </Link>
    )
  }

  const variant = product.variants?.find((v) => v.stock > 0) ?? null
  const soldOut = product.variants?.length ? variant === null : product.stock <= 0

  if (soldOut) {
    return (
      <p className={cn(action, "pointer-events-none border-border-subtle bg-ink-50 text-text-tertiary")}>Sold out</p>
    )
  }

  return <AddToCartButton line={buildCartLine(product, variant)} className={action} />
}

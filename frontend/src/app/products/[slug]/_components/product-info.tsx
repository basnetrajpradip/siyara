import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Stars } from "@/components/ui/stars"
import type { Product } from "@/data/products/types"
import { formatRs } from "@/lib/format"
import { getDiscountPercent, getFinalPrice } from "@/lib/product-utils"

// Server Component: name, rating and price are plain HTML. Nothing here reacts to the user.
type ProductInfoProps = {
  product: Product
  /** the rating links down to the reviews, so it only shows when there are some to read */
  hasReviews: boolean
}

export function ProductInfo({ product, hasReviews }: ProductInfoProps) {
  const percentOff = getDiscountPercent(product)

  return (
    <div>
      <Link
        href={`/products?category=${product.category.slug}`}
        className="text-body-sm text-text-secondary underline-offset-4 hover:text-brand-600 hover:underline"
      >
        {product.category.name}
      </Link>
      {/* the page's only h1; the base style would make it display-size, too big next to a photo */}
      <h1 className="mt-2 text-h2 font-medium text-text-primary sm:text-h1">{product.name}</h1>

      {hasReviews && product.avgRating !== undefined && (
        <a href="#reviews-title" className="mt-3 inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-brand-600">
          <Stars value={product.avgRating} className="[&_svg]:size-4" />
          {product.avgRating.toFixed(1)}
          {product.reviewCount !== undefined && <span>({product.reviewCount} reviews)</span>}
        </a>
      )}

      <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-serif text-h2 text-text-primary">{formatRs(getFinalPrice(product))}</span>
        {percentOff !== null && (
          <>
            <span className="text-body-lg text-text-tertiary line-through">
              <span className="sr-only">Original price </span>
              {formatRs(product.price)}
            </span>
            <Badge tone="brand">{percentOff}% off</Badge>
          </>
        )}
      </p>
      <p className="mt-1 text-caption font-normal text-text-tertiary">Inclusive of all taxes</p>

      {product.shortDescription && <p className="mt-5 text-body-lg text-text-secondary">{product.shortDescription}</p>}
    </div>
  )
}

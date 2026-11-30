import Link from "next/link"
import { Stars } from "@/components/ui/stars"
import type { Testimonial } from "@/data/testimonials/types"

type ReviewCardProps = {
  review: Testimonial
  /** false on the product page, where "bought <this product>" would repeat the page title */
  showProduct?: boolean
}

// A quote, then who said it. No avatar circle or "verified" tick: the API doesn't tell us
// whether a reviewer bought the item, so the tick would be a claim we can't back up.
export function ReviewCard({ review, showProduct = true }: ReviewCardProps) {
  const { user, product } = review

  return (
    <figure className="flex h-full flex-col rounded-xl bg-surface-card p-5">
      <Stars value={review.rating} className="[&_svg]:size-4" />
      {review.comment && <blockquote className="mt-3 flex-1 text-body-md text-ink-800">{review.comment}</blockquote>}
      <figcaption className="mt-4 text-body-sm text-text-secondary">
        {/* Last initial only: a full name next to a city is more than a shop needs to publish. */}
        <span className="font-semibold text-text-primary">
          {user.firstName} {user.lastName.charAt(0)}.
        </span>
        {user.city && <>, {user.city}</>}
        {showProduct && (
          <span className="mt-0.5 block text-caption font-normal">
            on{" "}
            <Link
              href={`/products/${product.slug}`}
              className="text-text-secondary underline underline-offset-2 hover:text-brand-600"
            >
              {product.name}
            </Link>
          </span>
        )}
      </figcaption>
    </figure>
  )
}

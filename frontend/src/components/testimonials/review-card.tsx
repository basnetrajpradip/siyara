import Link from "next/link"
import { BadgeCheck } from "lucide-react"
import { Stars } from "@/components/ui/stars"
import type { Testimonial } from "@/data/testimonials/types"

type ReviewCardProps = {
  review: Testimonial
  /** false on the product page, where "bought <this product>" would repeat the page title */
  showProduct?: boolean
}

export function ReviewCard({ review, showProduct = true }: ReviewCardProps) {
  const { user, product } = review

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border-subtle bg-surface-card p-5 shadow-lg shadow-brand-100">
      <Stars value={review.rating} className="[&_svg]:size-4" />
      {review.comment && (
        <blockquote className="mt-3 flex-1 text-body-md text-ink-800">&ldquo;{review.comment}&rdquo;</blockquote>
      )}
      <figcaption className="mt-4 flex items-center gap-3 border-t border-border-subtle pt-4">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 font-serif text-h4 text-white"
        >
          {user.firstName.charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1 text-body-sm font-semibold text-text-primary">
            {/* Last initial only: a full name next to a city is more than a shop needs to publish. */}
            {user.firstName} {user.lastName.charAt(0)}.
            <BadgeCheck className="size-4 text-success-600" aria-hidden="true" />
            <span className="sr-only">, verified buyer</span>
          </span>
          <span className="block text-caption font-normal text-text-secondary">
            {user.city}
            {showProduct && (
              <>
                {user.city && " · "}bought{" "}
                <Link href={`/products/${product.slug}`} className="text-text-secondary underline-offset-2 hover:text-brand-600 hover:underline">
                  {product.name}
                </Link>
              </>
            )}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}

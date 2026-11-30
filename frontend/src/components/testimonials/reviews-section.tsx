import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { SectionHeading } from "@/components/layout/section-heading"
import { getProductReviews, getTestimonials } from "@/lib/testimonials"
import { cn } from "@/lib/utils"
import { ReviewCard } from "./review-card"

type ReviewsSectionProps = {
  /** on the product page: only this product's reviews */
  productId?: string
  className?: string
}

// In components/testimonials/, not components/home/: the homepage and the product page both
// render it. Same component, different data, chosen by one optional prop.
export async function ReviewsSection({ productId, className }: ReviewsSectionProps) {
  const reviews = productId ? await getProductReviews(productId) : await getTestimonials()
  const onProductPage = productId !== undefined

  // Homepage with no reviews: skip the section. Product page: say so, because a missing
  // "Reviews" heading reads as a broken page, an empty state doesn't.
  if (reviews.length === 0 && !onProductPage) return null

  return (
    <section
      aria-labelledby="reviews-title"
      className={cn(onProductPage ? "py-12" : "bg-blush-50 py-12 lg:py-16", className)}
    >
      <Container>
        <SectionHeading id="reviews-title" title={onProductPage ? "Reviews" : "What customers say"} />

        {reviews.length === 0 ? (
          <p className="mt-4 text-body-md text-text-secondary">No reviews yet. Bought this? We&apos;d love to hear from you.</p>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {reviews.map((review, i) => (
              <li key={review.id}>
                <Reveal delay={i * 80} className="h-full">
                  <ReviewCard review={review} showProduct={!onProductPage} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}

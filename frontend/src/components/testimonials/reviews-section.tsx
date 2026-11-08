import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { SectionHeading } from "@/components/layout/section-heading"
import { Stars } from "@/components/ui/stars"
import { socialProof } from "@/data/home/hero"
import { getTestimonials } from "@/lib/testimonials"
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
  const reviews = await getTestimonials({ productId })
  const onProductPage = productId !== undefined

  // Homepage with no reviews: skip the section. Product page: say so, because a missing
  // "Reviews" heading reads as a broken page, an empty state doesn't.
  if (reviews.length === 0 && !onProductPage) return null

  return (
    <section
      aria-labelledby="reviews-title"
      className={cn(
        onProductPage ? "py-12" : "mt-12 bg-linear-to-b from-blush-50 to-cream-100 py-12 lg:mt-16 lg:py-14",
        className,
      )}
    >
      <Container>
        {onProductPage ? (
          <SectionHeading id="reviews-title" align="left" title="Customer Reviews" />
        ) : (
          <>
            <p className="flex items-center justify-center gap-2">
              <Stars value={socialProof.rating} className="[&_svg]:size-4" />
              <span className="text-body-sm font-semibold text-text-primary">{socialProof.rating} / 5</span>
            </p>
            <SectionHeading
              id="reviews-title"
              className="mt-2"
              title="Loved by Women Across Nepal"
              subtitle={`${socialProof.customers} happy customers in Kathmandu, Pokhara, Butwal and beyond.`}
            />
          </>
        )}

        {reviews.length === 0 ? (
          <p className="mt-4 text-body-md text-text-secondary">No reviews yet. Bought this? We&apos;d love to hear from you.</p>
        ) : (
          <ul className="mt-7 grid gap-4 md:grid-cols-3">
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

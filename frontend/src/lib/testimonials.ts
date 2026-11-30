// The only file that knows where testimonials come from. Today: data.ts. Later: a reviews service.
import { cache } from "react"
import { testimonials } from "@/data/testimonials/data"
import type { Testimonial } from "@/data/testimonials/types"

type TestimonialFilters = {
  /** only reviews of this product (the product page) */
  productId?: string
}

/** Newest first. Later: GET /api/review?productId= (backend wish list). */
export async function getTestimonials({ productId }: TestimonialFilters = {}): Promise<Testimonial[]> {
  return testimonials
    .filter((t) => !productId || t.product.id === productId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

/**
 * One product's reviews. Wrapped in cache() because the product page asks twice per request:
 * once to decide whether to show the rating link, once in <ReviewsSection />. cache() compares
 * arguments by value only for primitives, which is why this takes a plain id, not an object.
 */
export const getProductReviews = cache(async (productId: string) => getTestimonials({ productId }))

// The only file that knows where testimonials come from. Today: data.ts. Later: a reviews service.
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

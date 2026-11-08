import { CategorySection } from "@/components/home/categories/category-section"
import { Hero } from "@/components/home/hero/hero"
import { MarqueeRibbon } from "@/components/home/marquee/marquee-ribbon"
import { NewArrivals } from "@/components/home/new-arrivals/new-arrivals"
import { PromoSection } from "@/components/home/promo/promo-section"
import { ReviewsSection } from "@/components/testimonials/reviews-section"

// Incremental Static Regeneration (ISR): `/` is still built once as static HTML, but Next.js
// rebuilds it in the background at most once an hour when someone visits. Without this, the
// promo would stay on the page after `endsAt` until the next deploy (the build-time render
// decided it was active). The countdown hides itself in the browser in the meantime.
export const revalidate = 3600

// The homepage reads like a table of contents: each section fetches its own data
// (the async ones are Server Components), so this file only orders them.
// "Why choose Siyara?" isn't here: Day 5 merged it into the trust strip inside <Hero />.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <NewArrivals />
      <PromoSection />
      <ReviewsSection />
      <MarqueeRibbon />
    </main>
  )
}

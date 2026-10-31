import { CategorySection } from "@/components/home/categories/category-section"
import { Hero } from "@/components/home/hero/hero"
import { NewArrivals } from "@/components/home/new-arrivals/new-arrivals"

// The homepage reads like a table of contents: each section fetches its own data
// (CategorySection and NewArrivals are async Server Components), so this file only orders them.
// Day 5 adds the promo, why-choose, reviews and marquee sections below.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <NewArrivals />
    </main>
  )
}

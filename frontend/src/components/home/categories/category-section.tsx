import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { SectionHeading } from "@/components/layout/section-heading"
import { getCategories } from "@/lib/categories"
import { CategoryTile } from "./category-tile"

// An async Server Component: it fetches its own data, so page.tsx only has to place it.
// Only the four real categories: "New Arrivals" and "Sale" are collections, reached through
// the hero, the nav and their own sections.
export async function CategorySection() {
  const categories = await getCategories()

  return (
    <section aria-labelledby="categories-title" className="pt-12 lg:pt-16">
      <Container>
        <SectionHeading
          id="categories-title"
          eyebrow="Curated for you"
          title="Shop by Category"
          subtitle="Four handpicked edits for every occasion, from everyday kurtis to bridal lehengas."
        />
        <Reveal>
          {/* Phones: a swipeable row that bleeds to the screen edge (-mx-4 px-4), with a fade
              on the edge that has more tiles. From sm up: a plain 4-column grid, no fade. */}
          <ul className="edge-fade-x no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:mask-none">
            {categories.map((category) => (
              <li key={category.id} className="w-37 shrink-0 snap-start sm:w-auto">
                <CategoryTile category={category} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { SectionHeading } from "@/components/layout/section-heading"
import { ProductCard } from "@/components/products/product-card"
import { getCategories } from "@/lib/categories"
import { getNewArrivals } from "@/lib/products"
import { NewArrivalsTabs, type ArrivalCard, type ArrivalTab } from "./new-arrivals-tabs"

// Server Component: it fetches and renders every card on the server, then hands the finished
// cards to a client component that only decides which ones to show.
//
// This is the "pass Server Components as props" pattern. A client component can't *import*
// a server component, but it can *receive* one already rendered, as a prop or children.
// ProductCard stays a Server Component even though it ends up inside NewArrivalsTabs.
export async function NewArrivals() {
  const [products, categories] = await Promise.all([getNewArrivals(), getCategories()])

  // A product counts for a tab when it's in that category or one of its children.
  const inCategory = (categoryId: string) => (p: (typeof products)[number]) =>
    p.category.id === categoryId || p.category.parentId === categoryId

  // Tabs only for categories that have new arrivals: no tab that opens onto an empty grid.
  const tabs: ArrivalTab[] = categories
    .filter((c) => products.some(inCategory(c.id)))
    .map((c) => ({ id: c.id, label: c.name }))

  // No `preload` on these cards: they sit below the hero, so lazy loading is what we want.
  const cards: ArrivalCard[] = products.map((product) => ({
    id: product.id,
    categoryIds: categories.filter((c) => inCategory(c.id)(product)).map((c) => c.id),
    card: <ProductCard product={product} />,
  }))

  return (
    <section aria-labelledby="new-arrivals-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            id="new-arrivals-title"
            align="left"
            eyebrow="Fresh this week"
            title="New Arrivals"
            subtitle="The latest festive styles, restocked in all sizes."
          />
          <Link
            href="/products?collection=new-arrivals"
            className="group mb-1 flex items-center gap-2 text-body-sm font-semibold text-brand-600 focus-visible:rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            View all<span className="sr-only"> new arrivals</span>
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full bg-blush-100 transition-colors group-hover:bg-brand-600 group-hover:text-white"
            >
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>

        <NewArrivalsTabs tabs={tabs} cards={cards} />
      </Container>
    </section>
  )
}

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
        <SectionHeading
          id="new-arrivals-title"
          title="New arrivals"
          action={
            <Link
              href="/products?collection=new-arrivals"
              className="group flex items-center gap-1.5 text-body-sm font-semibold text-brand-600 underline-offset-4 hover:underline"
            >
              View all<span className="sr-only"> new arrivals</span>
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          }
        />

        <NewArrivalsTabs tabs={tabs} cards={cards} />
      </Container>
    </section>
  )
}

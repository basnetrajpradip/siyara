import { Container } from "@/components/layout/container"
import { ProductGrid } from "@/components/products/product-grid"

// loading.tsx wraps page.tsx in a <Suspense> boundary automatically. While the server is still
// working on a new filter, Next.js shows this right away, then swaps in the page.
// (With today's in-memory data you'll barely see it; with the real API you will.)
//
// Why the (list) folder: a loading.tsx covers its segment *and everything below it*. Placed in
// app/products/, it also wrapped /products/[slug], and that broke the 404: the skeleton streams
// out first with status 200, so notFound() runs too late to change it. A route group (a folder
// in parentheses, left out of the URL) gives the list its own boundary. URLs don't change.
export default function ProductsLoading() {
  return (
    <main aria-busy="true" className="pt-8 pb-16 lg:pt-12 lg:pb-24">
      <Container>
        <span className="sr-only">Loading products…</span>
        <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
          <div className="h-4 w-16 rounded-full bg-blush-100" />
          <div className="mt-3 h-10 w-56 rounded-full bg-blush-100" />
          <div className="mt-6 flex gap-2">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="h-10 w-24 rounded-full bg-blush-50" />
            ))}
          </div>
          <ProductGrid className="mt-10">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border-subtle">
                <div className="aspect-3/4 bg-blush-50" />
                <div className="space-y-2 p-4">
                  <div className="h-3 w-1/3 rounded-full bg-blush-100" />
                  <div className="h-4 w-4/5 rounded-full bg-blush-100" />
                  <div className="h-4 w-1/2 rounded-full bg-blush-100" />
                  <div className="mt-4 h-11 rounded-full bg-blush-50" />
                </div>
              </div>
            ))}
          </ProductGrid>
        </div>
      </Container>
    </main>
  )
}

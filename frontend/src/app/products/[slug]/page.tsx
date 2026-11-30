import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, RotateCcw, Truck } from "lucide-react"
import { Container } from "@/components/layout/container"
import { SectionHeading } from "@/components/layout/section-heading"
import { ProductCard } from "@/components/products/product-card"
import { ProductGrid } from "@/components/products/product-grid"
import { WishlistButton } from "@/components/products/wishlist-button"
import { ReviewsSection } from "@/components/testimonials/reviews-section"
import { FREE_SHIPPING_THRESHOLD, RETURN_WINDOW_DAYS } from "@/lib/config"
import { getCategories } from "@/lib/categories"
import { formatRs } from "@/lib/format"
import { buildCartLine, getPrimaryImage } from "@/lib/product-utils"
import { getProductBySlug, getProducts, getRelatedProducts } from "@/lib/products"
import { getProductReviews } from "@/lib/testimonials"
import { BuyBox } from "./_components/buy-box"
import { ProductGallery } from "./_components/product-gallery"
import { ProductInfo } from "./_components/product-info"

type ProductPageProps = {
  // [slug] in the folder name becomes params.slug. Like searchParams, it's a Promise in Next 16.
  params: Promise<{ slug: string }>
}

// Prebuild one static page per product at build time (they show as ● SSG in the build output).
// A slug that isn't in this list still works: it renders on the first request, which calls
// notFound() if the product doesn't exist.
export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  // the same call as the page below; React's cache() in lib/products.ts makes it run once
  const product = await getProductBySlug(slug)
  if (!product) return { title: "Product not found" }

  const image = getPrimaryImage(product)
  return {
    title: product.name,
    description: product.shortDescription ?? undefined,
    openGraph: image ? { images: [{ url: image.url, alt: image.alt }] } : undefined,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  // Stops rendering and shows the nearest not-found.tsx (./not-found.tsx) with a 404 status.
  if (!product) notFound()

  // Independent, so they run in parallel. getProductReviews is cache()d: <ReviewsSection />
  // below asks for the same reviews and gets this result instead of a second lookup.
  const [related, reviews, categories] = await Promise.all([
    getRelatedProducts(product),
    getProductReviews(product.id),
    getCategories({ includeChildren: true }),
  ])

  // Home › Sarees › Silk Sarees › product: include the parent when the category is a child.
  const parent = product.category.parentId ? categories.find((c) => c.id === product.category.parentId) : null
  const crumbs = [
    { label: "Home", href: "/" },
    ...(parent ? [{ label: parent.name, href: `/products?category=${parent.slug}` }] : []),
    { label: product.category.name, href: `/products?category=${product.category.slug}` },
  ]
  const details = [
    product.fabric && { label: "Fabric", value: product.fabric },
    product.careInstructions && { label: "Care", value: product.careInstructions },
    product.sku && { label: "SKU", value: product.sku },
  ].filter((d): d is { label: string; value: string } => Boolean(d))

  return (
    <main className="pb-8">
      <Container>
        <nav aria-label="Breadcrumb" className="py-4">
          <ol className="flex flex-wrap items-center gap-1 text-body-sm text-text-secondary">
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-1">
                <Link href={crumb.href} className="text-text-secondary hover:text-brand-600">
                  {crumb.label}
                </Link>
                <ChevronRight aria-hidden="true" className="size-3.5" />
              </li>
            ))}
            <li aria-current="page" className="truncate text-text-primary">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative">
            <ProductGallery media={product.media} productName={product.name} />
            <WishlistButton productId={product.id} productName={product.name} className="absolute top-4 right-4" />
          </div>

          <div className="lg:py-4">
            <ProductInfo product={product} hasReviews={reviews.length > 0} />
            <div className="mt-8">
              {/* The server builds the cart snapshot; the client only adds the chosen variant. */}
              <BuyBox baseLine={buildCartLine(product, null)} variants={product.variants ?? []} />
            </div>

            <ul className="mt-8 space-y-2.5 border-t border-border-subtle pt-6 text-body-sm text-text-secondary">
              <li className="flex items-center gap-3">
                <Truck className="size-4.5 shrink-0 text-brand-600" aria-hidden="true" />
                Free delivery in Nepal on orders above {formatRs(FREE_SHIPPING_THRESHOLD)}
              </li>
              <li className="flex items-center gap-3">
                <RotateCcw className="size-4.5 shrink-0 text-brand-600" aria-hidden="true" />
                {RETURN_WINDOW_DAYS}-day returns and exchange.{" "}
                <Link href="/returns" className="font-medium underline underline-offset-4">
                  Details
                </Link>
              </li>
            </ul>

            {/* The description shows even when there are no detail rows (it used to be inside
                the details check and disappeared with them). */}
            {(product.description || details.length > 0) && (
              <section aria-labelledby="details-title" className="mt-8">
                <h2 id="details-title" className="font-sans text-body-lg font-semibold text-text-primary">
                  Product details
                </h2>
                {product.description && <p className="mt-2 text-body-md text-text-secondary">{product.description}</p>}
                {details.length > 0 && (
                  <dl className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
                    {details.map((d) => (
                      <div key={d.label} className="flex gap-4 py-2.5 text-body-md">
                        <dt className="w-20 shrink-0 text-text-tertiary">{d.label}</dt>
                        <dd className="text-text-primary">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            )}
          </div>
        </div>
      </Container>

      {/* The same component as the homepage, filtered to this product */}
      <ReviewsSection productId={product.id} />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="pt-4 pb-12">
          <Container>
            <SectionHeading id="related-title" title="You may also like" />
            <ProductGrid className="mt-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </ProductGrid>
          </Container>
        </section>
      )}
    </main>
  )
}

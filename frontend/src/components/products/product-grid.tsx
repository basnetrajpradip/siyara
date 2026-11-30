import { cn } from "@/lib/utils"

type ProductGridProps = {
  /** <ProductCard /> elements */
  children: React.ReactNode
  className?: string
}

// Layout only: it takes cards as children instead of a `products` prop, so the same grid
// works with server-rendered cards (/products, the product page) and with cards a client component
// filters (the New Arrivals tabs). It has no "use client" and no hooks, so it can render on
// either side of the boundary.
export function ProductGrid({ children, className }: ProductGridProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 xl:grid-cols-4", className)}>{children}</div>
  )
}

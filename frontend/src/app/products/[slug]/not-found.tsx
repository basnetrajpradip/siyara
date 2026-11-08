import Link from "next/link"
import { SearchX } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Rendered when page.tsx calls notFound(), with a real 404 status. It sits inside the root
// layout, so the navbar and footer are still there and people can find their way.
export default function ProductNotFound() {
  return (
    <main className="py-20">
      <Container className="flex flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-blush-50">
          <SearchX className="size-7 text-brand-400" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-h2 font-medium text-brand-800 sm:text-h1">We couldn&apos;t find that piece</h1>
        <p className="mt-2 max-w-md text-body-lg text-text-secondary">
          It may have sold out or moved. The rest of the collection is still here.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/products" className={buttonVariants()}>
            Browse all products
          </Link>
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            Back to home
          </Link>
        </div>
      </Container>
    </main>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { MapPinOff } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"

export const metadata: Metadata = { title: "Page not found" }

// The site-wide 404. Next.js renders it for any URL no route matches, and for notFound()
// calls that have no closer not-found.tsx (the product page has its own, next to it).
// It renders inside the root layout, so the navbar and footer stay and people can move on.
export default function NotFound() {
  return (
    <main>
      <Container>
        <EmptyState
          variant="page"
          icon={MapPinOff}
          title="This page doesn't exist"
          description="The link may be old or mistyped. Everything we sell is still one click away."
          actions={
            <>
              <Link href="/products" className={buttonVariants()}>
                Browse all products
              </Link>
              <Link href="/" className={buttonVariants({ variant: "outline" })}>
                Go to the homepage
              </Link>
            </>
          }
        />
      </Container>
    </main>
  )
}

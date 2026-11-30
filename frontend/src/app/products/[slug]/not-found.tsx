import Link from "next/link"
import { SearchX } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"

// Rendered when page.tsx calls notFound(), with a real 404 status. It's closer than
// app/not-found.tsx, so it wins for product URLs and can speak about products.
export default function ProductNotFound() {
  return (
    <main>
      <Container>
        <EmptyState
          variant="page"
          icon={SearchX}
          title="We couldn't find that piece"
          description="It may have sold out or moved. The rest of the collection is still here."
          actions={
            <>
              <Link href="/products" className={buttonVariants()}>
                Browse all products
              </Link>
              <Link href="/" className={buttonVariants({ variant: "outline" })}>
                Back to home
              </Link>
            </>
          }
        />
      </Container>
    </main>
  )
}

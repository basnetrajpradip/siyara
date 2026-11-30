import type { Metadata } from "next"
import Link from "next/link"
import { CircleUserRound } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"

export const metadata: Metadata = { title: "My Account", robots: { index: false } }

// Stub so the navbar's account icon (signed-in users) leads somewhere. proxy.ts only lets
// visitors with a refresh-token cookie in; everyone else goes to /login first.
export default function ProfilePage() {
  return (
    <main>
      <Container>
        <EmptyState
          variant="page"
          icon={CircleUserRound}
          title="My account"
          description="Orders, addresses and account details will appear here."
          actions={
            <Link href="/wishlist" className={buttonVariants({ variant: "outline" })}>
              View your wishlist
            </Link>
          }
        />
      </Container>
    </main>
  )
}

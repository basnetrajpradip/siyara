import type { Metadata } from "next"
import Link from "next/link"
import { CircleUserRound } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"

export const metadata: Metadata = { title: "Log in", robots: { index: false } }

// Stub so the navbar's account icon (guests) leads somewhere. The auth store, services and
// zod schemas already exist (store/useAuthStore.ts, validation/auth.validation.ts); the real
// form is outside this migration. proxy.ts sends signed-in users away from this page.
export default function LoginPage() {
  return (
    <main>
      <Container>
        <EmptyState
          variant="page"
          icon={CircleUserRound}
          title="Accounts are coming soon"
          description="You don't need an account to browse or fill your bag: it's saved on this device."
          actions={
            <Link href="/products" className={buttonVariants()}>
              Continue shopping
            </Link>
          }
        />
      </Container>
    </main>
  )
}

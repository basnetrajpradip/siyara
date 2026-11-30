import type { Metadata } from "next"
import Link from "next/link"
import { CreditCard } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { CONTACT } from "@/lib/config"

export const metadata: Metadata = { title: "Checkout", robots: { index: false } }

// Placeholder until orders and payments exist (backend wish list). proxy.ts already sends
// guests to /login?returnTo=/checkout before this page renders.
export default function CheckoutPage() {
  return (
    <main>
      <Container>
        <EmptyState
          variant="page"
          icon={CreditCard}
          title="Checkout is almost ready"
          description={
            <>
              Online ordering opens soon. Until then, call or message us on{" "}
              <a href={CONTACT.phoneHref} className="font-medium underline underline-offset-4">
                {CONTACT.phone}
              </a>{" "}
              and we&apos;ll place your order for you.
            </>
          }
          actions={
            <Link href="/cart" className={buttonVariants({ variant: "outline" })}>
              Back to your bag
            </Link>
          }
        />
      </Container>
    </main>
  )
}

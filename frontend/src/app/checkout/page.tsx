import type { Metadata } from "next"
import Link from "next/link"
import { CreditCard } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { CONTACT } from "@/lib/config"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Checkout", robots: { index: false } }

// Placeholder until orders and payments exist (backend wish list). proxy.ts already sends
// guests to /login?returnTo=/checkout before this page renders.
export default function CheckoutPage() {
  return (
    <main className="py-20">
      <Container className="flex max-w-xl flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-blush-50">
          <CreditCard className="size-7 text-brand-400" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-h2 font-medium text-brand-800 sm:text-h1">Checkout is almost ready</h1>
        <p className="mt-2 text-body-lg text-text-secondary">
          Online ordering opens soon. Until then, call or message us on{" "}
          <a href={CONTACT.phoneHref} className="font-medium underline underline-offset-4">
            {CONTACT.phone}
          </a>{" "}
          and we&apos;ll place your order for you.
        </p>
        <Link href="/cart" className={cn(buttonVariants({ variant: "outline" }), "mt-7")}>
          Back to your bag
        </Link>
      </Container>
    </main>
  )
}

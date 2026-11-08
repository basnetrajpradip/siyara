import type { Metadata } from "next"
import Link from "next/link"
import { CircleUserRound } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "My Account", robots: { index: false } }

// Stub so the navbar's account icon (signed-in users) leads somewhere. proxy.ts only lets
// visitors with a refresh-token cookie in; everyone else goes to /login first.
export default function ProfilePage() {
  return (
    <main className="py-20">
      <Container className="flex max-w-md flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-blush-50">
          <CircleUserRound className="size-7 text-brand-400" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-h2 font-medium text-brand-800 sm:text-h1">My account</h1>
        <p className="mt-2 text-body-lg text-text-secondary">Orders, addresses and account details will appear here.</p>
        <Link href="/wishlist" className={cn(buttonVariants({ variant: "outline" }), "mt-7")}>
          View your wishlist
        </Link>
      </Container>
    </main>
  )
}

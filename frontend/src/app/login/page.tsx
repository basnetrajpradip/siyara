import type { Metadata } from "next"
import Link from "next/link"
import { CircleUserRound } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Log in", robots: { index: false } }

// Stub so the navbar's account icon (guests) leads somewhere. The auth store, services and
// zod schemas already exist (store/useAuthStore.ts, validation/auth.validation.ts); the real
// form is outside this migration. proxy.ts sends signed-in users away from this page.
export default function LoginPage() {
  return (
    <main className="py-20">
      <Container className="flex max-w-md flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-blush-50">
          <CircleUserRound className="size-7 text-brand-400" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-h2 font-medium text-brand-800 sm:text-h1">Accounts are coming soon</h1>
        <p className="mt-2 text-body-lg text-text-secondary">
          You don&apos;t need an account to browse or fill your bag: it&apos;s saved on this device.
        </p>
        <Link href="/products" className={cn(buttonVariants(), "mt-7")}>
          Continue shopping
        </Link>
      </Container>
    </main>
  )
}

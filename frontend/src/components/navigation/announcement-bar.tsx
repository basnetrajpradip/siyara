import Link from "next/link"
import { PackageSearch, Sparkles, Truck } from "lucide-react"
import { Container } from "@/components/layout/container"
import { FREE_SHIPPING_THRESHOLD } from "@/lib/config"
import { formatRs } from "@/lib/format"

// No "use client": nothing here reacts to the user, so it ships as plain HTML with zero JS.
// Login moved to the navbar's account icon, which can tell guests from signed-in users.
export function AnnouncementBar() {
  // A labelled <section> is a region landmark, so the bar's text isn't outside every landmark (axe).
  return (
    <section aria-label="Store announcement" className="bg-linear-to-r from-brand-800 via-brand-600 to-brand-800 text-white">
      <Container className="flex h-9 items-center justify-between gap-3 text-caption">
        <p className="flex min-w-0 flex-1 items-center justify-center gap-1.5 sm:justify-start lg:justify-center">
          <Sparkles className="size-3.5 shrink-0 text-gold-300" aria-hidden="true" />
          <Truck className="hidden size-3.5 shrink-0 text-gold-300 sm:block" aria-hidden="true" />
          <span className="truncate tracking-wide">
            Free delivery on orders above{" "}
            <strong className="font-bold text-gold-200">{formatRs(FREE_SHIPPING_THRESHOLD)}</strong> within Nepal
          </span>
        </p>
        <Link
          href="/track-order"
          className="hidden shrink-0 items-center gap-1.5 text-white/90 transition-colors hover:text-white sm:flex"
        >
          <PackageSearch className="size-3.5" aria-hidden="true" />
          Track Order
        </Link>
      </Container>
    </section>
  )
}

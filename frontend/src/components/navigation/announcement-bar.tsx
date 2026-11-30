import Link from "next/link"
import { PackageSearch } from "lucide-react"
import { Container } from "@/components/layout/container"
import { FREE_SHIPPING_THRESHOLD } from "@/lib/config"
import { formatRs } from "@/lib/format"

// No "use client": nothing here reacts to the user, so it ships as plain HTML with zero JS.
// Login moved to the navbar's account icon, which can tell guests from signed-in users.
export function AnnouncementBar() {
  // A labelled <section> is a region landmark, so the bar's text isn't outside every landmark (axe).
  return (
    <section aria-label="Store announcement" className="bg-brand-800 text-white">
      <Container className="flex h-9 items-center justify-between gap-3 text-caption">
        <p className="min-w-0 flex-1 truncate text-center sm:text-left lg:text-center">
          Free delivery in Nepal on orders over {formatRs(FREE_SHIPPING_THRESHOLD)}
          <span className="hidden sm:inline"> · Cash on delivery available</span>
        </p>
        <Link
          href="/track-order"
          className="hidden shrink-0 items-center gap-1.5 text-white/90 transition-colors hover:text-white sm:flex"
        >
          <PackageSearch className="size-3.5" aria-hidden="true" />
          Track an order
        </Link>
      </Container>
    </section>
  )
}

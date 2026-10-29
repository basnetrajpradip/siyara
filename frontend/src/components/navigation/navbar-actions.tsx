"use client"

import Link from "next/link"
import { CircleUserRound, Heart, Search, ShoppingBag } from "lucide-react"
import { useAuthStore } from "@/store/useAuthStore"
import { cn } from "@/lib/utils"

const iconButton =
  "relative grid size-10 place-items-center rounded-full text-ink-800 transition hover:bg-blush-50 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95"

// Client because it reads stores. Day 3 swaps the zeros for the cart/wishlist stores
// (guarded with useHasMounted) and wires search/cart to open their overlays.
export function NavbarActions() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const wishlistCount = 0
  const cartCount = 0

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      <button type="button" aria-label="Search" className={iconButton}>
        <Search className="size-5" aria-hidden="true" />
      </button>
      <Link href="/wishlist" aria-label={countLabel("Wishlist", wishlistCount)} className={iconButton}>
        <Heart className="size-5" aria-hidden="true" />
        <CountBadge count={wishlistCount} />
      </Link>
      <Link
        href={isAuthenticated ? "/profile" : "/login"}
        aria-label={isAuthenticated ? "My account" : "Log in or register"}
        className={iconButton}
      >
        <CircleUserRound className="size-5" aria-hidden="true" />
      </Link>
      <button type="button" aria-label={countLabel("Shopping bag", cartCount)} className={iconButton}>
        <ShoppingBag className="size-5" aria-hidden="true" />
        <CountBadge count={cartCount} />
      </button>
    </div>
  )
}

/** "Shopping bag, 3 items": the badge is visual only, so the count goes in the label */
function countLabel(label: string, count: number) {
  return count > 0 ? `${label}, ${count} ${count === 1 ? "item" : "items"}` : label
}

function CountBadge({ count, className }: { count: number; className?: string }) {
  if (count <= 0) return null

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -top-0.5 -right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brand-600 px-1 text-overline leading-none tracking-normal text-white ring-2 ring-white",
        className,
      )}
    >
      {count > 9 ? "9+" : count}
    </span>
  )
}

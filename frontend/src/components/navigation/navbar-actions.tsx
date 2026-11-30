"use client"

import Link from "next/link"
import { CircleUserRound, Heart, Search, ShoppingBag } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { useHasMounted } from "@/hooks/use-has-mounted"
import { cn } from "@/lib/utils"
import { selectCartCount, useCartStore } from "@/store/use-cart-store"
import { useUiStore } from "@/store/use-ui-store"
import { useAuthStore } from "@/store/useAuthStore"
import { selectWishlistCount, useWishlistStore } from "@/store/use-wishlist-store"

// `relative` anchors the count badge. The rest (size, hover, focus ring) is the shared variant.
const iconButton = cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "relative")

// Client because it reads stores and handles clicks. Search and the bag don't render their
// overlays here: they flip `overlay` in the UI store, and the overlays in app/layout.tsx open.
export function NavbarActions() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const openOverlay = useUiStore((s) => s.open)

  // The counts come from localStorage, which the server can't read: it renders 0. Showing the
  // real count on the very first client render would make React's hydration see different
  // HTML. So the first render matches the server (0), and the count appears right after mount.
  const hasMounted = useHasMounted()
  const wishlistCount = useWishlistStore(selectWishlistCount)
  const cartCount = useCartStore(selectCartCount)
  const wishlistBadge = hasMounted ? wishlistCount : 0
  const cartBadge = hasMounted ? cartCount : 0

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      <button
        type="button"
        aria-label="Search"
        aria-haspopup="dialog"
        onClick={() => openOverlay("search")}
        className={iconButton}
      >
        <Search className="size-5" aria-hidden="true" />
      </button>
      <Link href="/wishlist" aria-label={countLabel("Wishlist", wishlistBadge)} className={iconButton}>
        <Heart className="size-5" aria-hidden="true" />
        <CountBadge count={wishlistBadge} />
      </Link>
      <Link
        href={isAuthenticated ? "/profile" : "/login"}
        aria-label={isAuthenticated ? "My account" : "Log in or register"}
        className={iconButton}
      >
        <CircleUserRound className="size-5" aria-hidden="true" />
      </Link>
      <button
        type="button"
        aria-label={countLabel("Shopping bag", cartBadge)}
        aria-haspopup="dialog"
        onClick={() => openOverlay("cart")}
        className={iconButton}
      >
        <ShoppingBag className="size-5" aria-hidden="true" />
        <CountBadge count={cartBadge} />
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

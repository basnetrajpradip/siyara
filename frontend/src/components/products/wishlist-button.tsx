"use client"

import { Heart } from "lucide-react"
import { toast } from "sonner"
import { useHasMounted } from "@/hooks/use-has-mounted"
import { cn } from "@/lib/utils"
import { useWishlistStore } from "@/store/use-wishlist-store"

type WishlistButtonProps = {
  productId: string
  productName: string
  className?: string
}

// A client island inside the (server) ProductCard: only this button ships JavaScript.
export function WishlistButton({ productId, productName, className }: WishlistButtonProps) {
  const toggle = useWishlistStore((s) => s.toggle)
  // Selecting a boolean, not the whole ids array: this card re-renders only when *its*
  // product is added or removed, not when any other heart is clicked.
  const inWishlist = useWishlistStore((s) => s.ids.includes(productId))

  // The wishlist lives in localStorage, which the server can't read, so the server renders an
  // empty heart. The first client render must match it, then the real state shows after mount.
  const hasMounted = useHasMounted()
  const wished = hasMounted && inWishlist

  function handleClick() {
    const added = toggle(productId)
    if (added) toast.success("Saved to your wishlist", { description: productName })
    else toast("Removed from your wishlist", { description: productName })
  }

  return (
    <button
      type="button"
      // A fixed label plus aria-pressed: screen readers announce "Save … to wishlist,
      // toggle button, pressed". Swapping the label on every click would be read as a new button.
      aria-label={`Save ${productName} to wishlist`}
      aria-pressed={wished}
      onClick={handleClick}
      className={cn(
        "grid size-10 place-items-center rounded-full bg-white/95 shadow-md transition active:scale-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        wished ? "text-brand-600" : "text-ink-600 hover:text-brand-600",
        className,
      )}
    >
      {/* key: a new element when `wished` flips, so pop-in replays on every save */}
      <Heart
        key={String(wished)}
        aria-hidden="true"
        className={cn("size-4.5", wished && "animate-pop-in fill-brand-600")}
      />
    </button>
  )
}

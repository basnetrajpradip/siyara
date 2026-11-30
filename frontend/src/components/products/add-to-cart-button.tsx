"use client"

import { ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { useCartStore, type CartLine } from "@/store/use-cart-store"
import { useUiStore } from "@/store/use-ui-store"

type AddToCartButtonProps = {
  /** built on the server with buildCartLine(): a small plain object, not the whole Product */
  line: Omit<CartLine, "qty">
  className?: string
}

// Quick add on product cards. ProductCard (a Server Component) renders it only for items that
// need no choice: one size and one color. Everything else links to the product page.
// Icon-only, so the name lives in aria-label (and in a tooltip via `title`).
export function AddToCartButton({ line, className }: AddToCartButtonProps) {
  const add = useCartStore((s) => s.add)

  function handleClick() {
    add(line)
    toast.success("Added to bag", {
      description: line.name,
      // getState() reads the store outside React: no subscription needed for a one-off call.
      action: { label: "View bag", onClick: () => useUiStore.getState().open("cart") },
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Add ${line.name} to bag`}
      title="Add to bag"
      className={cn(
        "grid size-10 place-items-center rounded-full bg-surface-card text-ink-800 shadow-md transition-colors hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        className,
      )}
    >
      <ShoppingBag className="size-4.5" aria-hidden="true" />
    </button>
  )
}

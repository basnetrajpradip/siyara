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

// Only for items that need no choice (one-size accessories). Clothing gets a "Choose size"
// link instead, decided in ProductCard on the server, so that link ships no JavaScript.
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
    <button type="button" onClick={handleClick} className={cn(className)}>
      <ShoppingBag className="size-4" aria-hidden="true" />
      Add to bag
      <span className="sr-only">: {line.name}</span>
    </button>
  )
}

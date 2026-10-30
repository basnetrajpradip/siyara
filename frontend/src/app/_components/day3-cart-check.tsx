"use client"

import { toast } from "sonner"
import { useCartStore, type CartLine } from "@/store/use-cart-store"
import { useUiStore } from "@/store/use-ui-store"

// Temporary Day 3 check: lets you fill the bag before Day 4 brings real product cards.
// The page (a Server Component) builds `line` and passes it down as a plain-object prop.
export function Day3CartCheck({ line }: { line: Omit<CartLine, "qty"> }) {
  const add = useCartStore((s) => s.add)
  const open = useUiStore((s) => s.open)

  return (
    <button
      type="button"
      onClick={() => {
        add(line)
        toast.success("Added to bag", { description: line.name, action: { label: "View bag", onClick: () => open("cart") } })
      }}
      className="mt-6 inline-flex h-11 items-center rounded-full bg-brand-600 px-6 text-body-sm font-semibold text-white hover:bg-brand-700"
    >
      Add a sample item to the bag
    </button>
  )
}

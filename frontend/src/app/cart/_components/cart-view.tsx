"use client"

import Link from "next/link"
import { ArrowRight, ShoppingBag } from "lucide-react"
import { CartLine } from "@/components/cart/cart-line"
import { FreeShippingMeter } from "@/components/cart/free-shipping-meter"
import { buttonVariants } from "@/components/ui/button"
import { useHasMounted } from "@/hooks/use-has-mounted"
import { lineKey, selectSubtotal, useCartStore } from "@/store/use-cart-store"
import { CartSummary } from "./cart-summary"

// Unlike the drawer, this page renders on the first load, during hydration. The server has no
// localStorage, so it rendered an empty cart; showing the real lines straight away would make
// the first client render differ from the server HTML (a hydration error). useHasMounted
// shows a skeleton for that first render, then the real bag.
export function CartView() {
  const hasMounted = useHasMounted()
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore(selectSubtotal)

  if (!hasMounted) {
    return (
      <div aria-hidden="true" className="mt-8 grid animate-pulse gap-8 motion-reduce:animate-none lg:grid-cols-[1fr_22rem]">
        <div className="h-64 rounded-3xl bg-blush-50" />
        <div className="h-56 rounded-3xl bg-blush-50" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center rounded-3xl bg-blush-50 px-6 py-16 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-white">
          <ShoppingBag className="size-7 text-brand-300" aria-hidden="true" />
        </span>
        <p className="mt-4 font-serif text-h4 text-text-primary">Your bag is empty</p>
        <p className="mt-1 max-w-sm text-body-md text-text-secondary">
          Beautiful sarees, kurtis and more are waiting for you.
        </p>
        <Link href="/products" className={buttonVariants({ className: "mt-6" })}>
          Start shopping <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    )
  }

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <section aria-label="Items in your bag" className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-card">
        <FreeShippingMeter subtotal={subtotal} className="border-b border-border-subtle" />
        {/* the same CartLine as the drawer, so remove + Undo work the same way here */}
        <ul className="space-y-6 p-5 sm:p-6">
          {items.map((line, index) => (
            <CartLine key={lineKey(line)} line={line} index={index} />
          ))}
        </ul>
      </section>
      <CartSummary subtotal={subtotal} />
    </div>
  )
}

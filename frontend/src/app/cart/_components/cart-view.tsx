"use client"

import Link from "next/link"
import { ArrowRight, ShoppingBag } from "lucide-react"
import { CartLine } from "@/components/cart/cart-line"
import { FreeShippingMeter } from "@/components/cart/free-shipping-meter"
import { buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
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
        <div className="h-64 rounded-2xl bg-blush-50" />
        <div className="h-56 rounded-2xl bg-blush-50" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <EmptyState
        className="mt-8 rounded-2xl border border-border-subtle"
        icon={ShoppingBag}
        title="Your bag is empty"
        description="Anything you add stays here, even if you close the tab."
        actions={
          <Link href="/products" className={buttonVariants()}>
            Start shopping <ArrowRight aria-hidden="true" />
          </Link>
        }
      />
    )
  }

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <section aria-label="Items in your bag" className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-card">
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

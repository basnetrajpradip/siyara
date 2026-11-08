"use client"

import Link from "next/link"
import { ArrowRight, ShoppingBag, X } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"
import { lineKey, selectCartCount, selectSubtotal, useCartStore } from "@/store/use-cart-store"
import { useUiStore } from "@/store/use-ui-store"
import { CartLine } from "./cart-line"
import { FreeShippingMeter } from "./free-shipping-meter"

/**
 * Mounted once in app/layout.tsx, opened from the navbar through the UI store.
 *
 * Sheet (Base UI Dialog underneath) replaces the mockup's hand-made drawer and its useLock():
 * focus moves into the drawer and is trapped there, Escape and the backdrop close it, the page
 * behind can't scroll, and focus goes back to the bag button on close.
 *
 * No useHasMounted here: the drawer's content only renders once someone opens it, which is
 * always after hydration, so it can read localStorage-backed state directly.
 */
export function CartDrawer() {
  const open = useUiStore((s) => s.overlay === "cart")
  const close = useUiStore((s) => s.close)
  const items = useCartStore((s) => s.items)
  const count = useCartStore(selectCartCount)
  const subtotal = useCartStore(selectSubtotal)

  return (
    <Sheet open={open} onOpenChange={(next) => !next && close()}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 bg-surface-card data-[side=right]:w-full data-[side=right]:border-border-subtle data-[side=right]:sm:max-w-md"
      >
        <SheetHeader className="flex-row items-center justify-between border-b border-border-subtle px-5 py-3">
          <SheetTitle className="flex items-center gap-2 font-serif text-h4 text-text-primary">
            <ShoppingBag className="size-5 text-brand-600" aria-hidden="true" />
            Shopping Bag
            {count > 0 && (
              <span className="rounded-full bg-blush-100 px-2 py-0.5 font-sans text-caption text-brand-700">
                {count} {count === 1 ? "item" : "items"}
              </span>
            )}
          </SheetTitle>
          <SheetClose
            aria-label="Close shopping bag"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "-mr-2")}
          >
            <X className="size-5" aria-hidden="true" />
          </SheetClose>
        </SheetHeader>

        {items.length === 0 ? (
          <EmptyBag />
        ) : (
          <>
            <FreeShippingMeter subtotal={subtotal} className="border-b border-border-subtle" />

            <ul className="thin-scroll flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {items.map((line, index) => (
                <CartLine key={lineKey(line)} line={line} index={index} onNavigate={close} />
              ))}
            </ul>

            <SheetFooter className="gap-0 border-t border-border-subtle px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-body-md text-text-secondary">Subtotal</span>
                <span className="font-serif text-h4 text-text-primary">{formatRs(subtotal)}</span>
              </div>
              <p className="mt-0.5 text-caption font-normal text-text-tertiary">
                Delivery and discount codes are calculated at checkout.
              </p>
              {/* /checkout is a placeholder until payments exist; proxy.ts asks guests to log in first */}
              <Link
                href="/checkout"
                onClick={close}
                className={cn(buttonVariants({ size: "lg" }), "mt-3 w-full")}
              >
                Proceed to Checkout <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <SheetClose className={cn(buttonVariants({ variant: "link" }), "mt-1 w-full")}>
                Continue shopping
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function EmptyBag() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-blush-50">
        <ShoppingBag className="size-7 text-brand-300" aria-hidden="true" />
      </span>
      <p className="mt-4 font-serif text-h4 text-text-primary">Your bag is empty</p>
      <p className="mt-1 max-w-60 text-body-sm text-text-secondary">
        Beautiful sarees, kurtis and more are waiting for you.
      </p>
      <SheetClose className={cn(buttonVariants(), "mt-5")}>
        Start Shopping <ArrowRight className="size-4" aria-hidden="true" />
      </SheetClose>
    </div>
  )
}

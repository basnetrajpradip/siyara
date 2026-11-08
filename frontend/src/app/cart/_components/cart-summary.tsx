import Link from "next/link"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { FREE_SHIPPING_THRESHOLD, PAYMENT_METHODS } from "@/lib/config"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"

// Plain props in, markup out (no hooks), so it has no "use client" of its own. It's rendered
// by CartView, a Client Component, which makes it client code here.
export function CartSummary({ subtotal }: { subtotal: number }) {
  const freeDelivery = subtotal >= FREE_SHIPPING_THRESHOLD

  return (
    <aside aria-labelledby="summary-title" className="rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-6 lg:sticky lg:top-28">
      <h2 id="summary-title" className="font-serif text-h4 text-text-primary">
        Order summary
      </h2>
      <dl className="mt-4 space-y-2 text-body-md">
        <div className="flex justify-between">
          <dt className="text-text-secondary">Subtotal</dt>
          <dd className="font-semibold text-text-primary">{formatRs(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-text-secondary">Delivery</dt>
          <dd className={cn(freeDelivery ? "font-semibold text-success-700" : "text-text-secondary")}>
            {freeDelivery ? "Free" : "Calculated at checkout"}
          </dd>
        </div>
      </dl>
      <p className="mt-3 border-t border-border-subtle pt-3 text-caption font-normal text-text-tertiary">
        Have a discount code? You can enter it at checkout.
      </p>
      {/* /checkout asks guests to log in first (proxy.ts) */}
      <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "mt-5 w-full")}>
        Proceed to checkout <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-caption font-normal text-text-secondary">
        <ShieldCheck className="size-4 text-success-600" aria-hidden="true" />
        Secure payment · {PAYMENT_METHODS.join(", ")}
      </p>
    </aside>
  )
}

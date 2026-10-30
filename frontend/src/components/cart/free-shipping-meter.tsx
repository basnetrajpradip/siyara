import { Truck } from "lucide-react"
import { FREE_SHIPPING_THRESHOLD } from "@/lib/config"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"

// Plain props in, markup out: no hooks and no directive. It renders on the client inside the
// cart drawer today, and could render on the server on /cart (Day 7) without changes.
export function FreeShippingMeter({ subtotal, className }: { subtotal: number; className?: string }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  return (
    <div className={cn("bg-blush-50 px-5 py-3.5", className)}>
      <p className="flex items-center gap-1.5 text-body-sm text-ink-800">
        <Truck className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
        {remaining > 0 ? (
          <span>
            Add <strong className="font-semibold text-brand-700">{formatRs(remaining)}</strong> more for free delivery
          </span>
        ) : (
          <strong className="font-semibold text-success-700">You&apos;ve unlocked free delivery!</strong>
        )}
      </p>
      <div
        role="progressbar"
        aria-label="Progress to free delivery"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-blush-100"
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-brand-500 to-gold-500 transition-[width] duration-500 motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { buttonVariants } from "@/components/ui/button"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"
import { lineKey, MAX_LINE_QTY, useCartStore, type CartLine as CartLineData } from "@/store/use-cart-store"

type CartLineProps = {
  line: CartLineData
  /** position in the cart, so Undo puts the line back in the same place */
  index: number
  /** e.g. close the drawer when the product link is followed */
  onNavigate?: () => void
}

// Shared by the drawer (today) and the /cart page (Day 7), so the remove + Undo logic lives
// here once instead of in both.
export function CartLine({ line, index, onNavigate }: CartLineProps) {
  const setQty = useCartStore((s) => s.setQty)
  const remove = useCartStore((s) => s.remove)
  const restore = useCartStore((s) => s.restore)
  const key = lineKey(line)
  const variant = [line.size && `Size ${line.size}`, line.color].filter(Boolean).join(" · ")

  function handleRemove() {
    remove(key)
    toast(`Removed ${line.name}`, {
      action: { label: "Undo", onClick: () => restore(line, index) },
    })
  }

  return (
    <li className="flex gap-3.5">
      {/* alt="": the product name is right next to it, so a screen reader would hear it twice */}
      <Image
        src={line.image}
        alt=""
        width={72}
        height={92}
        className="h-23 w-18 shrink-0 rounded-xl border border-border-subtle object-cover object-top"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <Link
              href={`/products/${line.slug}`}
              onClick={onNavigate}
              className="line-clamp-2 text-body-sm font-semibold text-text-primary hover:text-brand-600"
            >
              {line.name}
            </Link>
            {variant && <p className="mt-0.5 text-caption text-text-secondary">{variant}</p>}
          </div>
          <button
            type="button"
            aria-label={`Remove ${line.name}`}
            onClick={handleRemove}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "-mt-2 -mr-2 text-text-tertiary hover:bg-error-50 hover:text-error-700")}
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <QuantityStepper
            value={line.qty}
            max={MAX_LINE_QTY}
            onChange={(qty) => setQty(key, qty)}
            label={`Quantity of ${line.name}`}
          />
          <p className="text-body-md font-semibold text-text-primary">{formatRs(line.unitPrice * line.qty)}</p>
        </div>
      </div>
    </li>
  )
}

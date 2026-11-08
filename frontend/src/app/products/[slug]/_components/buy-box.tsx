"use client"

import { useState } from "react"
import { ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import type { ProductVariant } from "@/data/products/types"
import { MAX_LINE_QTY, useCartStore, type CartLine } from "@/store/use-cart-store"
import { useUiStore } from "@/store/use-ui-store"
import { VariantPicker } from "./variant-picker"

type BuyBoxProps = {
  /** built on the server with buildCartLine(product, null); the chosen variant fills in the rest */
  baseLine: Omit<CartLine, "qty">
  variants: ProductVariant[]
}

// The one interactive part of the product page. It owns the selection (color, size, quantity)
// because the picker, the stepper and the button all depend on it. The server sends only what
// this needs (a cart-line snapshot and the variants), not the whole Product.
export function BuyBox({ baseLine, variants }: BuyBoxProps) {
  const add = useCartStore((s) => s.add)
  const hasSizes = variants.some((v) => v.size !== null)

  // Start on the first color that has anything in stock. Size starts empty on purpose:
  // pre-selecting one would send people home with the wrong saree blouse size.
  const [color, setColor] = useState<string | null>(() => (variants.find((v) => v.stock > 0) ?? variants[0])?.color ?? null)
  const [size, setSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)

  const variant = variants.find((v) => v.color === color && (!hasSizes || v.size === size)) ?? null
  const soldOut = variants.length > 0 && variants.every((v) => v.stock === 0)
  // the store caps a line at MAX_LINE_QTY; the variant's stock can be lower
  const maxQty = Math.max(1, Math.min(MAX_LINE_QTY, variant?.stock ?? MAX_LINE_QTY))
  const quantity = Math.min(qty, maxQty)
  const canAdd = !soldOut && (variants.length === 0 || (variant !== null && variant.stock > 0))

  function handleColorChange(next: string) {
    setColor(next)
    // keep the size if the new color has it in stock, otherwise make them choose again
    if (size && !variants.some((v) => v.color === next && v.size === size && v.stock > 0)) setSize(null)
    setQty(1)
  }

  function handleAdd() {
    if (!canAdd) return
    add({ ...baseLine, variantId: variant?.id ?? null, size: variant?.size ?? null, color: variant?.color ?? null }, quantity)
    toast.success("Added to bag", {
      description: [baseLine.name, variant?.size && `Size ${variant.size}`].filter(Boolean).join(" · "),
      action: { label: "View bag", onClick: () => useUiStore.getState().open("cart") },
    })
  }

  return (
    <div className="space-y-6">
      <VariantPicker
        variants={variants}
        color={color}
        size={size}
        onColorChange={handleColorChange}
        onSizeChange={(s) => {
          setSize(s)
          setQty(1)
        }}
      />

      {variant && variant.stock > 0 && variant.stock <= 3 && (
        <p className="text-body-sm font-medium text-warning-700">Only {variant.stock} left in this size</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper value={quantity} onChange={setQty} max={maxQty} label="Quantity" />
        <Button size="lg" className="flex-1" disabled={!canAdd} onClick={handleAdd}>
          <ShoppingBag className="size-4" aria-hidden="true" />
          {soldOut ? "Sold out" : "Add to bag"}
        </Button>
      </div>
      {/* Says *why* the button is disabled; a disabled button alone doesn't. */}
      {hasSizes && !size && !soldOut && (
        <p className="-mt-3 text-body-sm text-text-secondary">Choose a size to add this to your bag.</p>
      )}
    </div>
  )
}

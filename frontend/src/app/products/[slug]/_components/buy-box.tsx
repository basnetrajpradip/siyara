"use client"

import { useRef, useState } from "react"
import { ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import type { ProductVariant } from "@/data/products/types"
import { useHasMounted } from "@/hooks/use-has-mounted"
import { useScrolledPast } from "@/hooks/use-scrolled-past"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"
import { lineKey, lineMaxQty, useCartStore, type CartLine } from "@/store/use-cart-store"
import { useUiStore } from "@/store/use-ui-store"
import { SIZE_PICKER_ID, VariantPicker } from "./variant-picker"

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
  const items = useCartStore((s) => s.items)
  const hasMounted = useHasMounted()
  const hasSizes = variants.some((v) => v.size !== null)

  // Start on the first color that has anything in stock. Size starts empty on purpose:
  // pre-selecting one would send people home with the wrong saree blouse size.
  const [color, setColor] = useState<string | null>(() => (variants.find((v) => v.stock > 0) ?? variants[0])?.color ?? null)
  const [size, setSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)

  // The sticky bar on phones appears once the real button row has scrolled off the top.
  const actionsRef = useRef<HTMLDivElement>(null)
  const showStickyBar = useScrolledPast(actionsRef)

  const variant = variants.find((v) => v.color === color && (!hasSizes || v.size === size)) ?? null
  const soldOut = variants.length > 0 && variants.every((v) => v.stock === 0)
  const line = { ...baseLine, variantId: variant?.id ?? null, size: variant?.size ?? null, color: variant?.color ?? null, stock: variant?.stock ?? baseLine.stock }

  // How many more fit: the line's cap (stock, at most MAX_LINE_QTY) minus what's already in
  // the bag. The cart is read from localStorage, which the server doesn't have, so it counts
  // as empty until mounted; otherwise the first render could differ from the server HTML.
  const inBag = hasMounted ? (items.find((l) => lineKey(l) === lineKey(line))?.qty ?? 0) : 0
  const room = lineMaxQty(line) - inBag
  const quantity = Math.max(1, Math.min(qty, room))
  const chosen = variants.length === 0 || (variant !== null && variant.stock > 0)
  const canAdd = !soldOut && chosen && room > 0

  function handleColorChange(next: string) {
    setColor(next)
    // keep the size if the new color has it in stock, otherwise make them choose again
    if (size && !variants.some((v) => v.color === next && v.size === size && v.stock > 0)) setSize(null)
    setQty(1)
  }

  function handleAdd() {
    if (!canAdd) return
    add(line, quantity)
    setQty(1)
    toast.success("Added to bag", {
      description: [baseLine.name, variant?.size && `Size ${variant.size}`].filter(Boolean).join(" · "),
      action: { label: "View bag", onClick: () => useUiStore.getState().open("cart") },
    })
  }

  /** The sticky bar's "Choose size": back up to the sizes, with the first one focused. */
  function goToSizes() {
    const picker = document.getElementById(SIZE_PICKER_ID)
    picker?.scrollIntoView({ block: "start" })
    picker?.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus({ preventScroll: true })
  }

  // Says *why* the button is disabled; a disabled button alone doesn't.
  const hint = soldOut
    ? null
    : hasSizes && !size
      ? "Choose a size to add this to your bag."
      : chosen && room <= 0
        ? "You already have all we have of this in your bag."
        : null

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
        <p className="text-body-sm font-medium text-warning-700">
          Only {variant.stock} left{hasSizes ? " in this size" : ""}
        </p>
      )}

      <div ref={actionsRef}>
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper value={quantity} onChange={setQty} max={Math.max(1, room)} label="Quantity" />
          <Button size="lg" className="flex-1" disabled={!canAdd} onClick={handleAdd}>
            <ShoppingBag aria-hidden="true" />
            {soldOut ? "Sold out" : "Add to bag"}
          </Button>
        </div>
        {hint && <p className="mt-3 text-body-sm text-text-secondary">{hint}</p>}
      </div>

      {/* Phones only (lg:hidden), and only once the real buttons are off screen. It repeats
          the main action, so it's hidden from screen readers with `inert` while invisible, and
          the real button stays the one in the reading order. */}
      {!soldOut && (
        <div
          inert={!showStickyBar}
          className={cn(
            "fixed inset-x-0 bottom-0 z-header border-t border-border-subtle bg-surface-card px-4 py-3 transition-transform duration-200 motion-reduce:transition-none lg:hidden",
            showStickyBar ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-sm font-medium text-text-primary">{baseLine.name}</p>
              <p className="text-body-sm text-text-secondary">
                {formatRs(baseLine.unitPrice)}
                {size && <> · Size {size}</>}
              </p>
            </div>
            {hasSizes && !size ? (
              <Button onClick={goToSizes}>Choose size</Button>
            ) : (
              <Button disabled={!canAdd} onClick={handleAdd}>
                <ShoppingBag aria-hidden="true" />
                Add to bag
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

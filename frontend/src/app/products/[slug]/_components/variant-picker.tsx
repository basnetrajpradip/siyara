import Link from "next/link"
import type { ProductVariant } from "@/data/products/types"
import { cn } from "@/lib/utils"

export const SIZE_PICKER_ID = "size-picker"

type VariantPickerProps = {
  variants: ProductVariant[]
  color: string | null
  size: string | null
  onColorChange: (color: string) => void
  onSizeChange: (size: string) => void
}

// Controlled: BuyBox owns the selection and passes it down, because the add button needs it
// too. No "use client" needed: it takes functions as props, so only a Client Component can
// render it, and it becomes client code through that import.
//
// Native radio buttons inside a <fieldset>: arrow keys, "1 of 5" announcements and form
// semantics come from the browser. The circles are hidden (sr-only) and the label is styled.
export function VariantPicker({ variants, color, size, onColorChange, onSizeChange }: VariantPickerProps) {
  const colors = [...new Map(variants.map((v) => [v.color, v.colorHex])).entries()]
  const sizes = [...new Set(variants.map((v) => v.size).filter((s): s is string => s !== null))]
  const stockOf = (s: string) => variants.find((v) => v.color === color && v.size === s)?.stock ?? 0

  return (
    <div className="space-y-6">
      {colors.length > 1 && (
        <fieldset>
          <legend className="text-body-sm font-semibold text-text-primary">
            Color: <span className="font-normal text-text-secondary">{color}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {colors.map(([name, hex]) => (
              <label key={name} className="cursor-pointer">
                <input
                  type="radio"
                  name="color"
                  value={name}
                  checked={color === name}
                  onChange={() => onColorChange(name)}
                  className="peer sr-only"
                />
                <span className="sr-only">{name}</span>
                <span
                  aria-hidden="true"
                  className="block size-10 rounded-full ring-1 ring-ink-900/15 ring-inset outline-offset-3 transition peer-checked:outline-2 peer-checked:outline-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-ring"
                  // colorHex is product data (the fabric's color), not a design token
                  style={{ backgroundColor: hex }}
                />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {sizes.length > 0 && (
        // the id lets the sticky bar's "Choose size" scroll back here
        <fieldset id={SIZE_PICKER_ID} className="scroll-mt-28">
          <div className="flex items-center justify-between">
            <legend className="text-body-sm font-semibold text-text-primary">
              Size{size && <span className="font-normal text-text-secondary">: {size}</span>}
            </legend>
            <Link href="/size-guide" className="text-body-sm font-medium underline underline-offset-4">
              Size guide
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => {
              const soldOut = stockOf(s) === 0
              return (
                <label key={s} className={cn(soldOut ? "cursor-not-allowed" : "cursor-pointer")}>
                  <input
                    type="radio"
                    name="size"
                    value={s}
                    checked={size === s}
                    disabled={soldOut}
                    onChange={() => onSizeChange(s)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "grid h-11 min-w-12 place-items-center rounded-full border px-3 text-body-sm font-medium transition-colors",
                      "peer-focus-visible:ring-2 peer-focus-visible:ring-ring",
                      "peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white",
                      soldOut
                        ? "border-border-subtle text-text-disabled line-through"
                        : "border-border-default text-text-primary hover:border-brand-400",
                    )}
                  >
                    {s}
                    {soldOut && <span className="sr-only"> (sold out)</span>}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      )}
    </div>
  )
}

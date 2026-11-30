import { Minus, Plus } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  /** what is being counted, for screen readers: "Quantity of Lavender Kurti" */
  label: string
  className?: string
}

// No "use client" needed: it takes an onChange function, so only Client Components can render
// it, and anything a Client Component imports is client code already.
export function QuantityStepper({ value, onChange, min = 1, max = 99, label, className }: QuantityStepperProps) {
  const button = cn(buttonVariants({ variant: "ghost", size: "icon" }), "disabled:text-text-disabled disabled:opacity-100")

  return (
    <div role="group" aria-label={label} className={cn("inline-flex items-center rounded-full border border-border-subtle", className)}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        <Minus className="size-3.5" aria-hidden="true" />
      </button>
      {/* aria-live: screen readers hear the new number after each press */}
      <span aria-live="polite" className="w-6 text-center text-body-sm font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <Plus className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

type StarsProps = {
  /** 0–5, halves are shown */
  value: number
  /** sizes the stars too, e.g. "[&_svg]:size-4" */
  className?: string
}

export function Stars({ value, className }: StarsProps) {
  return (
    <span
      role="img"
      aria-label={`Rated ${Number(value.toFixed(1))} out of 5`}
      className={cn("inline-flex items-center gap-0.5 [&_svg]:size-3", className)}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const fill = value >= i + 0.75 ? "full" : value >= i + 0.25 ? "half" : "empty"
        return (
          <span key={i} className="relative inline-flex">
            <Star className="text-blush-200" fill="currentColor" strokeWidth={0} aria-hidden="true" />
            {fill !== "empty" && (
              <span className={cn("absolute inset-0 overflow-hidden", fill === "half" ? "w-1/2" : "w-full")}>
                <Star className="text-gold-500" fill="currentColor" strokeWidth={0} aria-hidden="true" />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

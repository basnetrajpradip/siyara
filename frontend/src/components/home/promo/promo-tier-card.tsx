import type { PromoTier } from "@/data/promo/types"
import { formatRs } from "@/lib/format"
import { cn } from "@/lib/utils"
import { CopyCodeButton } from "./copy-code-button"

type PromoTierCardProps = {
  tier: PromoTier
  /** the biggest discount gets the gold card and the "Best deal" label */
  highlight?: boolean
}

// Server Component: the numbers are plain HTML. Only the copy button inside it is client code.
export function PromoTierCard({ tier, highlight = false }: PromoTierCardProps) {
  return (
    <li
      className={cn(
        "relative flex flex-col items-center rounded-2xl px-4 py-6 text-center",
        highlight ? "bg-cream-50 shadow-xl shadow-gold-900/30 ring-2 ring-gold-400" : "bg-white/10 ring-1 ring-white/25",
      )}
    >
      {highlight && (
        <span className="absolute -top-3 rounded-full bg-ink-900 px-3 py-1 text-overline text-gold-300 uppercase">
          Best deal
        </span>
      )}
      <p className={cn("font-serif text-display-2 leading-none", highlight ? "text-brand-700" : "text-white")}>
        {tier.percentOff}%<span className="text-h4"> off</span>
      </p>
      <p className={cn("mt-3 text-body-sm", highlight ? "text-text-secondary" : "text-white/80")}>
        On orders of <strong className="font-semibold">{formatRs(tier.minOrderAmount)}</strong> or more
      </p>
      <CopyCodeButton code={tier.code} tone={highlight ? "light" : "dark"} />
    </li>
  )
}

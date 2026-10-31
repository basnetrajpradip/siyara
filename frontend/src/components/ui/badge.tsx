import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Written by hand in shadcn's shape (cva + `variant` prop) instead of `shadcn add badge`, which
// would bring back the generic tones and the `cn` package import fixed on Day 3.
// Every tone keeps text at 4.5:1 or better. The mockup's white-on-gold-500 was about 2.4:1.
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-overline leading-none whitespace-nowrap uppercase tracking-wider [&_svg]:size-3",
  {
    variants: {
      tone: {
        /** sale, "Hot" */
        brand: "bg-brand-600 text-white",
        /** bestseller, premium */
        gold: "bg-gold-100 text-gold-800",
        /** new */
        success: "bg-success-100 text-success-800",
        /** limited edition */
        dark: "bg-ink-900 text-gold-300",
        /** neutral label, e.g. "Sold out" */
        neutral: "bg-ink-100 text-ink-700",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
)

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />
}

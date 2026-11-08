import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Siyara's buttons, in one place. Focus ring, disabled state, radius and icon sizing live in the
 * base string, so every button gets them; before Day 5 they were copied into ~20 class strings.
 *
 * Two ways to use it:
 *   <Button variant="ghost" size="icon">…</Button>                     a real <button>
 *   <Link href="/x" className={buttonVariants({ size: "lg" })}>…</Link> a link that looks like one
 * The second form also works for Base UI parts like <SheetClose className={buttonVariants(…)} />.
 * buttonVariants() is a plain function, so Server Components can call it too.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** the one main action in a view */
        primary: "bg-brand-600 text-white shadow-lg shadow-brand-200 hover:bg-brand-700",
        /** the second action next to a primary one */
        outline: "border border-ink-900/15 bg-white/70 text-ink-900 hover:border-brand-300 hover:text-brand-600",
        /** icon buttons and quiet actions (close, menu, search) */
        ghost: "text-ink-800 hover:bg-blush-50 hover:text-brand-600 active:scale-95",
        link: "text-text-secondary underline-offset-4 hover:text-brand-600 hover:underline",
      },
      size: {
        default: "h-11 px-6 text-body-sm",
        /** Hero and drawer CTAs. The only buttons that stay uppercase after the Day 5 pass. */
        lg: "h-13 px-8 text-body-sm tracking-wider uppercase",
        /** 44px: the WCAG minimum touch target. Use this unless space is tight. */
        icon: "size-11 [&_svg:not([class*='size-'])]:size-5",
        /** 40px: the navbar, where five 44px icons would crowd a 360px phone */
        "icon-sm": "size-10 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button, buttonVariants }

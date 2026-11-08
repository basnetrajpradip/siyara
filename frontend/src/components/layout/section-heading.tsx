import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "center" | "left"
  /** id for the <h2>, so the section can point at it with aria-labelledby */
  id?: string
  className?: string
}

// A Server Component rendering a Client Component (Reveal) is fine; the reverse isn't.
// The heading text is still server HTML: it's passed to Reveal as children.
export function SectionHeading({ eyebrow, title, subtitle, align = "center", id, className }: SectionHeadingProps) {
  const centered = align === "center"

  return (
    <Reveal className={cn(centered ? "text-center" : "text-left", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {/* size and brand color come from the h2 base style in globals.css */}
      <h2 id={id} className="mt-1">
        {title}
      </h2>
      {/* One short gold "zari" rule. Day 5 replaced the heart divider here, so every section
          heading on the site changed with this one edit. */}
      <span aria-hidden="true" className={cn("mt-3 block h-0.5 w-10 rounded-full bg-gold-400", centered && "mx-auto")} />
      {subtitle && (
        <p className={cn("mt-2 max-w-xl text-body-md text-text-secondary", centered && "mx-auto")}>{subtitle}</p>
      )}
    </Reveal>
  )
}

import { Heart } from "lucide-react"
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
      <div aria-hidden="true" className={cn("mt-2 flex items-center gap-2", centered && "justify-center")}>
        <span className="h-px w-10 bg-linear-to-r from-transparent to-brand-300" />
        <Heart className="size-3 fill-brand-400 text-brand-400" />
        <span className="h-px w-10 bg-linear-to-l from-transparent to-brand-300" />
      </div>
      {subtitle && (
        <p className={cn("mt-2 max-w-xl text-body-md text-text-secondary", centered && "mx-auto")}>{subtitle}</p>
      )}
    </Reveal>
  )
}

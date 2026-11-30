import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"

type SectionHeadingProps = {
  title: string
  subtitle?: string
  /** id for the <h2>, so the section can point at it with aria-labelledby */
  id?: string
  /** a link on the right, e.g. "View all" (wraps under the title on narrow screens) */
  action?: ReactNode
  className?: string
}

// Every section heading on the site, so changing this file restyles all of them.
// Left-aligned title + optional one-line subtitle. The earlier eyebrow label, centered layout
// and gold rule were dropped: stacked on every section they made the page feel templated.
//
// A Server Component rendering a Client Component (Reveal) is fine; the reverse isn't.
// The heading text is still server HTML: it's passed to Reveal as children.
export function SectionHeading({ title, subtitle, id, action, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-3", className)}>
      <div>
        {/* size and brand color come from the h2 base style in globals.css */}
        <h2 id={id}>{title}</h2>
        {subtitle && <p className="mt-1.5 max-w-xl text-body-md text-text-secondary">{subtitle}</p>}
      </div>
      {action}
    </Reveal>
  )
}

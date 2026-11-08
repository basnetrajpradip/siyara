import { Container } from "@/components/layout/container"
import { trustItems } from "@/data/home/trust"
import { cn } from "@/lib/utils"

// The store promises, under the hero, and the only place they appear on the page (Day 5 merged
// "Why choose Siyara?" into it). The copy comes from data/home/trust.ts.
export function TrustStrip() {
  return (
    <Container className="relative pb-4">
      <ul className="grid grid-cols-2 gap-y-5 rounded-2xl border border-border-subtle bg-surface-card px-2 py-5 shadow-xl shadow-brand-100 sm:grid-cols-3 sm:px-4 lg:grid-cols-5">
        {trustItems.map((item, i) => (
          <li key={item.title} className={cn(
              "flex items-center gap-3 px-2 sm:px-4",
              i > 0 && "lg:border-l lg:border-border-subtle",
              // five items in two columns leave one alone: let the last one span the row on phones
              i === trustItems.length - 1 && "col-span-2 justify-center sm:col-span-1 sm:justify-start",
            )}>
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-blush-50 text-brand-600 ring-1 ring-blush-100"
            >
              <item.icon className="size-5" strokeWidth={1.8} />
            </span>
            <span>
              <span className="block text-body-sm font-semibold text-text-primary">{item.title}</span>
              <span className="block text-caption font-normal text-text-secondary">{item.subtitle}</span>
            </span>
          </li>
        ))}
      </ul>
    </Container>
  )
}

import { Container } from "@/components/layout/container"
import { trustItems } from "@/data/home/trust"

// The store promises, under the hero, and the only place they appear on the page (Day 5 merged
// "Why choose Siyara?" into it). The copy comes from data/home/trust.ts.
// A plain row between two hairlines: four short facts don't need a card each.
export function TrustStrip() {
  return (
    <div className="border-y border-border-subtle bg-surface-card">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 py-4 text-body-sm text-text-secondary lg:flex lg:justify-between">
          {trustItems.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <item.icon className="size-4 shrink-0 text-brand-600" strokeWidth={1.8} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}

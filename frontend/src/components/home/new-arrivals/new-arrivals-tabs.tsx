"use client"

import { Fragment, useState } from "react"
import { ProductGrid } from "@/components/products/product-grid"
import { cn } from "@/lib/utils"

export type ArrivalTab = { id: string; label: string }

export type ArrivalCard = {
  id: string
  /** the tabs this card shows under (its category, plus the parent category) */
  categoryIds: string[]
  /** a <ProductCard /> the server already rendered */
  card: React.ReactNode
}

const ALL = "all"

// The client island of the section: one piece of state (the selected tab). The cards arrive
// pre-rendered from the server, so this file doesn't import ProductCard, and the product data
// never has to be serialized into a client bundle as props.
export function NewArrivalsTabs({ tabs, cards }: { tabs: ArrivalTab[]; cards: ArrivalCard[] }) {
  const [selected, setSelected] = useState(ALL)
  const visible = selected === ALL ? cards : cards.filter((c) => c.categoryIds.includes(selected))
  const selectedLabel = tabs.find((t) => t.id === selected)?.label

  return (
    <>
      {/* Filter buttons with aria-pressed, not role="tablist": real tabs need arrow-key
          navigation and separate panels, which a simple filter doesn't. */}
      <div role="group" aria-label="Filter new arrivals" className="edge-fade-x no-scrollbar mt-5 -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:mask-none">
        {[{ id: ALL, label: "All" }, ...tabs].map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={selected === tab.id}
            onClick={() => setSelected(tab.id)}
            className={cn(
              "h-10 shrink-0 rounded-full border px-5 text-body-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              selected === tab.id
                ? "border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-200"
                : "border-border-subtle bg-surface-card text-text-secondary hover:border-brand-300 hover:text-brand-600",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Sighted users see the grid change; this tells screen reader users that it did. */}
      <p aria-live="polite" className="sr-only">
        {selected === ALL ? `Showing all ${visible.length} new arrivals` : `Showing ${visible.length} ${selectedLabel}`}
      </p>

      <ProductGrid className="mt-6">
        {/* Keyed by product: switching tabs keeps the cards that stay visible mounted,
            so their wishlist hearts don't flicker. */}
        {visible.map((c) => (
          <Fragment key={c.id}>{c.card}</Fragment>
        ))}
      </ProductGrid>
    </>
  )
}

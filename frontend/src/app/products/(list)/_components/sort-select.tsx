"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { ChevronDown } from "lucide-react"
import { DEFAULT_SORT, SORT_OPTIONS, type ProductSort } from "@/lib/product-query"

// Client because choosing an option has to *do* something (change the URL). Links can't do that
// from a <select>. The page reads `sort` from searchParams on the server; this only writes it.
//
// No <Suspense> around useSearchParams() here, unlike NavLink: /products reads searchParams,
// so it renders per request and the params are known on the server. NavLink lives in the
// layout, which is prerendered at build time, when there are no params yet.
export function SortSelect({ value }: { value: ProductSort }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleChange(next: string) {
    const params = new URLSearchParams(searchParams)
    if (next === DEFAULT_SORT) params.delete("sort")
    else params.set("sort", next)
    const qs = params.toString()
    // push, not replace: Back undoes the sort like any other filter. scroll: false keeps the
    // visitor where they are instead of jumping to the top.
    router.push(qs ? `/products?${qs}` : "/products", { scroll: false })
  }

  return (
    <label className="flex items-center gap-2 text-body-sm text-text-secondary">
      Sort by
      <span className="relative">
        <select
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          className="h-11 appearance-none rounded-full border border-border-default bg-surface-card pr-10 pl-4 text-body-sm font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-text-secondary"
        />
      </span>
    </label>
  )
}

"use client"

import { ArrowUp } from "lucide-react"
import { useScrolled } from "@/hooks/use-scrolled"

// Reuses the header's scroll hook (one more subscriber, not another hand-written listener).
// It sits bottom-right; sonner's toasts moved to top-center (app/layout.tsx), so they never overlap.
export function BackToTop() {
  const show = useScrolled(600)

  if (!show) return null

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
      }}
      className="fixed right-5 bottom-5 z-floating grid size-11 animate-fade-in place-items-center rounded-full bg-white text-brand-700 shadow-xl ring-1 ring-border-subtle transition-colors hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  )
}

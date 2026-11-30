"use client"

import { useCallback, useSyncExternalStore, type RefObject } from "react"

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  window.addEventListener("resize", onChange)
  return () => {
    window.removeEventListener("scroll", onChange)
    window.removeEventListener("resize", onChange)
  }
}

/**
 * true while `ref`'s element is above the top of the screen: the user has scrolled past it.
 * Used by the product page's sticky bar, which appears once the real "Add to bag" is gone.
 *
 * Same pattern as useScrolled. Not IntersectionObserver: it only reports when an element
 * crosses the screen edge, so a jump straight past it (the End key, a #reviews link) goes
 * from "below" to "above" without a crossing, and the bar would never appear.
 * The server snapshot is `false`, so hydration matches.
 */
export function useScrolledPast(ref: RefObject<HTMLElement | null>) {
  const getSnapshot = useCallback(() => (ref.current ? ref.current.getBoundingClientRect().bottom < 0 : false), [ref])
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

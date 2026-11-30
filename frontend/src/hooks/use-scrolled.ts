"use client"

import { useSyncExternalStore } from "react"

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}

/**
 * true once the page is scrolled past `threshold` px. Used by the sticky header, and on Day 3
 * by back-to-top. The server snapshot is `false`, so the first client render matches the
 * server HTML and there's no hydration mismatch.
 */
export function useScrolled(threshold = 8) {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  )
}

"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: React.ReactNode
  /** ms to wait before animating, for staggering siblings */
  delay?: number
  className?: string
}

/**
 * Fades its children in when they scroll into view.
 *
 * SSR-safe: the server HTML is always visible. Only after mount, and only for elements that
 * start below the fold, do we set data-reveal="hidden" (see the `reveal` utility in globals.css).
 * If JS is slow or fails, nothing stays invisible.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    // Already on screen at mount: hiding it now would make it flash.
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return

    // Set on the DOM node directly, not through state: React never renders data-reveal,
    // so it can't overwrite it, and the server and client markup stay identical.
    el.dataset.reveal = "hidden"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.reveal = "shown"
        observer.disconnect()
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}

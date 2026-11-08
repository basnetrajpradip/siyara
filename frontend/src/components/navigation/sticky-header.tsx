"use client"

import { useScrolled } from "@/hooks/use-scrolled"
import { cn } from "@/lib/utils"

/**
 * The only part of the header that needs the browser: it watches scroll to add a shadow.
 * Everything inside arrives as `children`, so it stays server-rendered. A Client Component
 * can't import a Server Component, but it can receive one as children.
 */
export function StickyHeader({ children }: { children: React.ReactNode }) {
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        "sticky top-0 z-header border-b bg-white/90 backdrop-blur-md transition-shadow",
        scrolled ? "border-border-subtle shadow-lg shadow-brand-600/10" : "border-transparent",
      )}
    >
      {children}
    </header>
  )
}

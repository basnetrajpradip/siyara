"use client"

import { useId, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import type { NavChild } from "@/data/navigation/main-nav"
import { cn } from "@/lib/utils"
import { NavLink } from "./nav-link"

type NavDropdownProps = {
  label: string
  href: string
  items: NavChild[]
  /** classes for the top-level link, shared with the plain links in the navbar */
  linkClassName: string
}

/**
 * A "disclosure" menu: the label is a normal link (Sarees → all sarees), and a separate
 * chevron button opens the list. Mouse users get hover; keyboard users Tab to the chevron and
 * press Enter. Tabbing past a closed menu skips its links, instead of walking through all 19.
 */
export function NavDropdown({ label, href, items, linkClassName }: NavDropdownProps) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  return (
    <div
      className="relative flex items-center gap-0.5"
      // pointer, not mouse, events: on a tablet a tap fires mouseenter *and* click,
      // which would open and immediately close the menu
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return
        setOpen(false)
        buttonRef.current?.focus()
      }}
    >
      <NavLink href={href} sectionHrefs={items.map((item) => item.href)} className={linkClassName}>
        {label}
      </NavLink>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${label} menu`}
        onClick={() => setOpen((o) => !o)}
        className="grid size-6 place-items-center rounded-full text-ink-600 transition-colors hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <ChevronDown
          className={cn("size-3.5 transition-transform motion-reduce:transition-none", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {/* `invisible` (visibility: hidden) also removes the links from the Tab order */}
      <div
        id={panelId}
        className={cn(
          "absolute top-full left-1/2 z-10 w-52 -translate-x-1/2 pt-1 transition duration-200 motion-reduce:transition-none",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
        )}
      >
        <ul className="overflow-hidden rounded-xl border border-border-subtle bg-surface-card py-2 shadow-xl shadow-brand-600/15">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-body-sm text-text-secondary transition-all hover:bg-blush-50 hover:pl-5 hover:text-brand-600 focus-visible:bg-blush-50 focus-visible:text-brand-600 focus-visible:outline-none data-active:text-brand-600 motion-reduce:transition-none"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

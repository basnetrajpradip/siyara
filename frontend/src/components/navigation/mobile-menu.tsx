"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { ChevronDown, CircleUserRound, Heart, PackageSearch, Phone, X } from "lucide-react"
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { mainNav, type NavItem } from "@/data/navigation/main-nav"
import { CONTACT } from "@/lib/config"
import { cn } from "@/lib/utils"
import { useUiStore } from "@/store/use-ui-store"
import { useAuthStore } from "@/store/useAuthStore"
import { selectWishlistCount, useWishlistStore } from "@/store/use-wishlist-store"
import { Logo } from "./logo"
import { NavLink } from "./nav-link"

/**
 * Mounted once in app/layout.tsx, opened by MobileMenuButton. Reads the same main-nav.ts as the
 * desktop navbar, so the two menus can't drift apart (the mockup's NAV and MENU_LINKS did).
 */
export function MobileMenu() {
  const open = useUiStore((s) => s.overlay === "menu")
  const close = useUiStore((s) => s.close)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const wishlistCount = useWishlistStore(selectWishlistCount)

  const footerLink =
    "flex h-11 items-center gap-2.5 text-body-sm font-medium text-ink-800 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

  return (
    <Sheet open={open} onOpenChange={(next) => !next && close()}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="gap-0 bg-surface-card data-[side=left]:w-[86%] data-[side=left]:max-w-85 data-[side=left]:border-border-subtle lg:hidden"
      >
        <SheetHeader className="flex-row items-center justify-between border-b border-border-subtle px-4 py-3">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          {/* a click on the logo link bubbles up here (Enter on a link fires click too) */}
          <div onClick={close}>
            <Logo />
          </div>
          <SheetClose
            aria-label="Close menu"
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink-800 transition-colors hover:bg-blush-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <X className="size-5" aria-hidden="true" />
          </SheetClose>
        </SheetHeader>

        <nav aria-label="Main" className="thin-scroll flex-1 overflow-y-auto px-4 py-2">
          <ul>
            {mainNav.map((item) => (
              <MenuItem key={item.href} item={item} onNavigate={close} />
            ))}
          </ul>
        </nav>

        <SheetFooter className="gap-0 border-t border-border-subtle bg-blush-50 px-4 py-3">
          <Link href={isAuthenticated ? "/profile" : "/login"} onClick={close} className={footerLink}>
            <CircleUserRound className="size-4 text-brand-600" aria-hidden="true" />
            {isAuthenticated ? "My account" : "Log in / Register"}
          </Link>
          <Link href="/track-order" onClick={close} className={footerLink}>
            <PackageSearch className="size-4 text-brand-600" aria-hidden="true" /> Track Order
          </Link>
          <Link href="/wishlist" onClick={close} className={footerLink}>
            <Heart className="size-4 text-brand-600" aria-hidden="true" /> Wishlist
            {wishlistCount > 0 && <span className="text-text-tertiary">({wishlistCount})</span>}
          </Link>
          <a href={CONTACT.phoneHref} className={footerLink}>
            <Phone className="size-4 text-brand-600" aria-hidden="true" /> {CONTACT.phone}
          </a>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

const topLink =
  "flex min-h-12 flex-1 items-center gap-2 text-body-md font-semibold tracking-wider uppercase transition-colors hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-active:text-brand-600"

/**
 * Same disclosure pattern as the desktop NavDropdown: the label goes to the section page and
 * a separate chevron button shows the sub-categories.
 */
function MenuItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const panelId = useId()
  const color = item.highlight ? "text-brand-600" : "text-text-primary"

  if (!item.children) {
    return (
      <li className="border-b border-border-subtle last:border-0">
        <NavLink href={item.href} onClick={onNavigate} className={cn(topLink, color)}>
          {item.label}
          {item.highlight && (
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-overline leading-none text-white">Hot</span>
          )}
        </NavLink>
      </li>
    )
  }

  return (
    <li className="border-b border-border-subtle last:border-0">
      <div className="flex items-center">
        <NavLink
          href={item.href}
          sectionHrefs={item.children.map((child) => child.href)}
          onClick={onNavigate}
          className={cn(topLink, color)}
        >
          {item.label}
        </NavLink>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-label={`${item.label} categories`}
          onClick={() => setExpanded((e) => !e)}
          className="-mr-2 grid size-11 place-items-center rounded-full text-ink-600 transition-colors hover:bg-blush-50 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ChevronDown
            className={cn(
              "size-4 transition-transform motion-reduce:transition-none",
              expanded && "rotate-180 text-brand-600",
            )}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* grid-rows 0fr → 1fr animates the height; `invisible` keeps closed links out of the Tab order */}
      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
          expanded ? "visible grid-rows-[1fr] pb-3 opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <ul className="flex flex-wrap gap-2 overflow-hidden">
          {item.children.map((child) => (
            <li key={child.href}>
              <NavLink
                href={child.href}
                onClick={onNavigate}
                className="inline-flex min-h-9 items-center rounded-full bg-blush-50 px-3.5 text-body-sm text-text-secondary transition-colors hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-active:bg-brand-600 data-active:text-white"
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

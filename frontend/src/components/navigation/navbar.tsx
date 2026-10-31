import { Container } from "@/components/layout/container"
import { mainNav } from "@/data/navigation/main-nav"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"
import { MobileMenuButton } from "./mobile-menu-button"
import { NavbarActions } from "./navbar-actions"
import { NavDropdown } from "./nav-dropdown"
import { NavLink } from "./nav-link"
import { StickyHeader } from "./sticky-header"

// Server Component: no "use client". The nav data, logo and markup render to HTML on the
// server. Only the islands below ship JavaScript: StickyHeader (scroll), NavLink (active
// state), NavDropdown (open/close), MobileMenuButton and NavbarActions (stores).

const desktopLink =
  "nav-link flex items-center gap-1 py-2 text-body-sm font-semibold tracking-wider uppercase transition-colors hover:text-brand-600 focus-visible:outline-none data-active:text-brand-600"

export function Navbar() {
  return (
    <StickyHeader>
      <Container className="flex h-16 items-center gap-2 lg:h-19">
        <div className="flex flex-1 items-center gap-1 lg:flex-none">
          <MobileMenuButton />
          <Logo />
        </div>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-5 lg:flex xl:gap-7">
          {mainNav.map((item) => {
            const className = cn(desktopLink, item.highlight ? "text-brand-600" : "text-ink-800")

            return item.children ? (
              <NavDropdown
                key={item.href}
                label={item.label}
                href={item.href}
                items={item.children}
                linkClassName={className}
              />
            ) : (
              <NavLink key={item.href} href={item.href} className={className}>
                {item.label}
                {item.highlight && (
                  <span className="ml-1 rounded-full bg-brand-600 px-1.5 py-px text-overline leading-none text-white">
                    Hot
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        <NavbarActions />
      </Container>

      {/* Mobile: the top-level links as a swipeable strip. Same data as the desktop nav.
          edge-fade-x (globals.css) fades the side that has more links, so it reads as scrollable. */}
      <nav aria-label="Categories" className="border-t border-border-subtle lg:hidden">
        <Container className="edge-fade-x no-scrollbar flex items-center gap-5 overflow-x-auto py-2.5">
          {mainNav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              sectionHrefs={item.children?.map((child) => child.href)}
              className={cn(
                "text-caption font-semibold tracking-wider whitespace-nowrap uppercase transition-colors data-active:text-brand-600",
                item.highlight ? "text-brand-600" : "text-text-secondary",
              )}
            >
              {item.label}
            </NavLink>
          ))}
        </Container>
      </nav>
    </StickyHeader>
  )
}

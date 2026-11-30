"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname, useSearchParams, type ReadonlyURLSearchParams } from "next/navigation"

type NavLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string
  /** other hrefs that count as "inside" this link, e.g. a dropdown's children */
  sectionHrefs?: string[]
}

/**
 * A Link that knows when it's active. Exact match → aria-current="page"; on one of
 * `sectionHrefs` → aria-current="true". Both also set data-active, for `data-active:` styles.
 *
 * Why Suspense: useSearchParams() can't be known while a page is prerendered at build time.
 * Without a boundary, Next.js would render everything up to the nearest one on the client,
 * which here is the whole layout. With it, the build ships a plain <Link> (the fallback) and
 * the active state fills in in the browser.
 */
export function NavLink({ sectionHrefs, ...linkProps }: NavLinkProps) {
  return (
    <Suspense fallback={<Link {...linkProps} />}>
      <ActiveNavLink sectionHrefs={sectionHrefs} {...linkProps} />
    </Suspense>
  )
}

function ActiveNavLink({ href, sectionHrefs = [], ...rest }: NavLinkProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const exact = matches(href, pathname, searchParams)
  const inSection = !exact && sectionHrefs.some((h) => matches(h, pathname, searchParams))

  return (
    <Link
      href={href}
      aria-current={exact ? "page" : inSection ? "true" : undefined}
      data-active={exact || inSection ? "" : undefined}
      {...rest}
    />
  )
}

/** Same path, and every query param in `href` is present with the same value. */
function matches(href: string, pathname: string, searchParams: ReadonlyURLSearchParams) {
  const url = new URL(href, "http://n") // the base only lets URL parse a relative href
  if (url.pathname !== pathname) return false
  for (const [key, value] of url.searchParams) {
    if (searchParams.get(key) !== value) return false
  }
  return true
}

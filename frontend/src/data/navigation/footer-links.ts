// Footer link groups with real routes (the mockup pointed all of them at #home).
// Each one resolves to a real page (app/(legal)/, app/track-order/, /products). Never comes from the API.

export type FooterLink = { label: string; href: string }
export type FooterLinkGroup = { title: string; links: FooterLink[] }

// Grouped by what people come to the footer for: browsing, or getting help with an order.
export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "New arrivals", href: "/products?collection=new-arrivals" },
      { label: "Sale", href: "/products?collection=sale" },
      { label: "Size guide", href: "/size-guide" },
      { label: "About us", href: "/about" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Track an order", href: "/track-order" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns & exchange", href: "/returns" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact us", href: "/contact" },
    ],
  },
]

/** Small print, in the footer's bottom row next to the copyright. */
export const legalLinks: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
]

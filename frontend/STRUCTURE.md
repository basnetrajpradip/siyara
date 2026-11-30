# Siyara frontend: how the code is organized

The tree as it really is after the one-week migration (Days 1–7). `new-code-structure.md` at the repo root describes a different project; this file replaces it for `frontend/`.

## Where does a file go?

```
Is this file a URL?                       → app/<route>/page.tsx
Used by exactly ONE route?                → app/<route>/_components/
Used ONLY on the homepage?                → components/home/<section>/
Used by 2+ routes?                        → components/<domain>/
Tiny primitive (button, badge, stars)?    → components/ui/
Page scaffolding (container, heading)?    → components/layout/
Header / footer / menus?                  → components/navigation/
Value that will come from the backend?    → data/<domain>/data.ts  (+ types.ts)
Static text that never comes from the API → data/<domain>/<name>.ts
Pure helper or business constant?         → lib/
Reusable stateful logic?                  → hooks/
Shared client state (cart, wishlist)?     → store/
```

## The tree

```
src/
├── app/                                   routes (Server Components unless noted)
│   ├── layout.tsx                         fonts, metadata template, header/footer, overlays, Toaster
│   ├── page.tsx                           / (static, revalidates hourly for the promo)
│   ├── not-found.tsx                      site-wide 404 (unknown URLs)
│   ├── error.tsx                          error boundary for every page (client)
│   ├── globals.css                        tokens, type scale, z-index scale, effects, reduced motion
│   ├── api/
│   │   ├── search/route.ts                GET /api/search?q=       (search dialog)
│   │   └── products/route.ts              GET /api/products?ids=   (wishlist page)
│   ├── products/
│   │   ├── (list)/                        route group: /products, with its own loading.tsx
│   │   │   ├── page.tsx                   reads searchParams: category, collection, sort, q
│   │   │   ├── loading.tsx                grid skeleton
│   │   │   └── _components/               product-filters (server Links), sort-select (client)
│   │   └── [slug]/
│   │       ├── page.tsx                   generateStaticParams + generateMetadata + notFound()
│   │       ├── not-found.tsx              product-specific 404 (wins over app/not-found.tsx)
│   │       └── _components/               product-gallery (client), product-info,
│   │                                      variant-picker, buy-box (client, incl. sticky mobile bar)
│   ├── cart/                              server shell + _components/cart-view (client), cart-summary
│   ├── wishlist/                          server shell + _components/wishlist-view (client)
│   ├── checkout/page.tsx                  stub (proxy.ts requires login)
│   ├── track-order/                       page + _components/track-order-form (client, zod)
│   ├── login/page.tsx, profile/page.tsx   stubs so the account icon resolves
│   └── (legal)/                           route group: shared layout, not part of the URL
│       ├── layout.tsx
│       ├── _components/                   page-header, legal-article
│       └── about/ size-guide/ shipping/ returns/ privacy/ terms/ faq/ contact/
│
├── components/
│   ├── ui/                                button (Siyara variants), badge, stars, quantity-stepper,
│   │                                      empty-state (404s, errors, empty bag/wishlist, no results),
│   │                                      sheet + dialog (shadcn, Base UI)
│   ├── layout/                            container, reveal (client), section-heading, back-to-top (client)
│   ├── navigation/                        announcement-bar, navbar, navbar-actions, nav-link, nav-dropdown,
│   │                                      sticky-header, mobile-menu(+button), footer, newsletter-form, logo
│   ├── products/                          product-card (server, whole card is the link) + its islands
│   │                                      wishlist-button, add-to-cart-button (icon quick add for
│   │                                      one-size, one-color items); product-grid (layout only)
│   ├── cart/                              cart-drawer, cart-line, free-shipping-meter
│   ├── search/                            search-dialog
│   ├── testimonials/                      reviews-section, review-card (homepage + product page)
│   └── home/                              hero/ (hero, trust-strip), categories/, new-arrivals/,
│                                          promo/ (section, tier card, countdown, copy button)
│
├── data/
│   ├── products/ categories/ testimonials/ promo/   types.ts (API contract) + data.ts (placeholder)
│   ├── home/                              hero, trust copy
│   ├── navigation/                        main-nav, footer-links (+ legal links for the bottom row)
│   ├── search/                            popular-searches
│   └── legal/                             about, shipping, returns, privacy, terms, faq, size-guide
│
├── lib/
│   ├── products.ts categories.ts testimonials.ts promo.ts   async getters (server only: they import data.ts)
│   ├── product-utils.ts                   price/image/cart-line helpers (client-safe)
│   ├── product-query.ts                   /products URL contract: parse + build hrefs (client-safe)
│   ├── config.ts format.ts utils.ts       business constants, formatRs, cn()
│   └── error-utils, query-utils, timezone  auth scaffolding from the initial setup
│
├── store/                                 use-cart-store, use-wishlist-store (persisted), use-ui-store,
│                                          useAuthStore (initial setup)
├── hooks/                                 use-has-mounted, use-scrolled, use-scrolled-past, use-countdown, useDebounce,
│                                          + auth scaffolding (useAuth, usePaginatedList, useResendTimer)
├── services/ types/ configs/ validation/  axios clients, API types, route lists, zod schemas
├── assets/icons/                          brand SVG icons as components
└── proxy.ts                               auth redirects (/checkout, /profile protected; /cart is public)
```

## Rules that keep it working

- **Server Components by default.** A file gets `"use client"` only when it needs state, effects, event handlers or browser APIs. Pages stay server-side and render small client islands (the heart, the sort select, the buy box).
- **Client code never imports `lib/products.ts`** (or any getter that imports `data.ts`). Use `lib/product-utils.ts`, `lib/product-query.ts` or a Route Handler in `app/api/`.
- **Backend-bound data:** components call `lib/<domain>.ts`; only those files import `data.ts`. When an endpoint ships, change the getter, delete `data.ts`, keep `types.ts`.
- **Styling:** only the tokens in `globals.css` (`brand/gold/ink/cream/blush/success/warning/error/info`, `text-display-1 … text-overline`, `z-floating/header/overlay/toast`). Buttons and button-looking links use `buttonVariants()` from `components/ui/button.tsx`.
- **Overlays** are mounted once in `app/layout.tsx` and opened through `useUiStore`. **Toasts** are `sonner` only.
- **Persisted state** (cart, wishlist) is read after mount (`useHasMounted`) wherever it renders during hydration.

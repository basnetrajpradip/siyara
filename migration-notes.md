# Migration notes: Days 5–7

What was built on 2026-11-08, why it was built that way, and what's left for you. The checklist itself is in [`migration-plan.md`](./migration-plan.md); the resulting tree is in [`frontend/STRUCTURE.md`](./frontend/STRUCTURE.md).

## Branches and commits

The branches are stacked like Days 1–4: each starts from the previous day's, so open the PRs in order (or retarget each after the previous one merges). Nothing has been pushed.

| Day | Branch | Commit | Base |
| --- | --- | --- | --- |
| 5 | `feat/home-2` | `3f1d37e` | `feat/home-1` (`4bde7ec`) |
| 6 | `feat/products` | `ce81e97` | `feat/home-2` |
| 7 | `feat/cart-wishlist` | `4bb2f14` | `feat/products` |

Every commit passed the pre-commit hook (`pnpm typecheck`, `pnpm lint`, `pnpm build`).

## Decisions you made before the work started

| Question | Your choice | Effect |
| --- | --- | --- |
| Git | Branch + commit per day | Three stacked commits above |
| Trust strip vs "Why choose Siyara?" | Keep the strip, drop the section | 5 promises under the hero; "Support" moved in, "Exciting offers" dropped (the promo says it) |
| Wishlist data | Route Handler | `GET /api/products?ids=` |
| Static page content | Short placeholder copy | `data/legal/*.ts`, every file marked `TODO(business)` |

---

## Day 5: homepage part 2 + polish

**Built:** promo section with countdown and copyable codes, reviews section, marquee ribbon, and the polish checklist.

**Why it's built this way**

- **The countdown can't break hydration.** `hooks/use-countdown.ts` uses `useSyncExternalStore` with a server snapshot of `null`. The server can't know the visitor's clock (and `/` is built ahead of time anyway), so the server HTML and the first client render both show `--`, and the real numbers arrive right after. It's the same trick as `use-has-mounted.ts`.
- **The promo really ends.** `getActivePromo()` returns `null` after `endsAt`, so the section disappears from the HTML. Since `/` is static, `app/page.tsx` now exports `revalidate = 3600` (**ISR**): Next.js re-renders the page in the background at most once an hour, so the promo goes away within an hour without a redeploy. If the page is already open when the timer hits zero, the countdown hides itself; it never restarts like the mockup's did.
- **Copy fix:** the mockup said the codes were "applied automatically" next to buttons that copy codes. The copy now says to enter them at checkout. If the clipboard is blocked, the toast shows the code instead of a false "Copied!".
- **Client islands stay small:** `PromoSection` and `PromoTierCard` are Server Components; only `PromoCountdown` (clock) and `CopyCodeButton` (clipboard) ship JavaScript.
- **Reviews live in `components/testimonials/`**, not `home/`, because the product page reuses them with `productId`. Reviewers show as "Prerana S." (last initial only), and the verified badge uses `success-600` instead of the mockup's off-palette `emerald`.
- **The marquee got a pause button.** Anything that moves for more than 5 seconds needs a way to stop it (WCAG 2.2.2), and hover alone doesn't help touch or keyboard users. Under reduced motion it becomes a still, wrapped row. Tailwind v4 has no `animation-play-state` utility, so `globals.css` gained `@utility paused`.
- **Polish applied once, used everywhere:**
  - `components/ui/button.tsx` now has Siyara variants. `buttonVariants()` is a plain function, so Server Components (the hero) and Base UI parts (`SheetClose`) use it as a `className`. The focus ring, disabled state and 44px icon size are defined once.
  - The z-index scale `z-floating/header/overlay/toast` replaces `z-40/z-50`. sonner gets its value through `style`, because its stylesheet is unlayered and beats any Tailwind class.
  - The heart divider was replaced by a gold rule in `section-heading.tsx`: one edit changed every section heading.
  - Nav links are sentence case. `btn-shine` was removed.
- **Fixed on the way:** your uncommitted button/z-index work was missing three imports (`cn`/`buttonVariants`), so `pnpm typecheck` failed at the start of the day.
- **Accessibility:** axe-core reported one moderate issue (the announcement bar wasn't inside a landmark). It's now a labelled `<section>`. Result: zero violations on `/` at 375px and 1280px.

## Day 6: product listing and product detail

**Built:** `/products` with category/collection/search filters and sorting, and `/products/[slug]` with gallery, variant picker, buy box, reviews and related products. Pressing Enter in the search dialog (or "See all results") opens `/products?q=…`.

**Why it's built this way**

- **The URL is the state.** `lib/product-query.ts` defines the contract: `parseProductQuery()` turns `searchParams` into a typed query and falls back to defaults on junk like `?sort=banana`. `productsHref()` builds links and leaves defaults out, so URLs stay clean and shareable. It imports no data, so the server page and the client `<select>` can both use it.
- **`searchParams` makes the page dynamic.** Its values aren't known at build time, so `/products` renders per request (`ƒ` in the build output). That's also why `SortSelect` can call `useSearchParams()` without `<Suspense>`, unlike `NavLink`, which lives in the prerendered layout.
- **Change from the plan: category filters are server `<Link>`s, not client buttons.** They work before JavaScript loads, open in new tabs, and ship no JS. Only the sort `<select>` needs the browser, because a `<select>` can't be a link.
- **Change from the plan: the `(list)` route group.** A `loading.tsx` wraps its segment and every segment below it. In `app/products/` it also wrapped `/products/[slug]`, and that broke the 404: the skeleton streams out first with status 200, so `notFound()` runs too late to change it. Moving the list into `app/products/(list)/` (parentheses: not part of the URL) gives the list its own loading boundary. Now `/products/unknown-slug` answers a real **404**.
- **The product page is prebuilt.** `generateStaticParams` builds all 8 products as static HTML (`●` SSG). `generateMetadata` gives each one its own title and OG image. `params` is a Promise in Next 16, so it's awaited.
- **`cache()` on `getProductBySlug`:** metadata and the page both call it in the same request. React's `cache()` makes the second call reuse the first, so when it becomes a real fetch the API is hit once.
- **The buy box gets only what it needs:** a cart-line snapshot (`buildCartLine(product, null)`) and the variants, not the whole `Product`. It owns color, size and quantity because the picker, the stepper and the button all depend on them.
  - Size starts empty, and the button stays disabled with a visible "Choose a size…" hint.
  - Sold-out sizes are struck through and disabled.
  - Quantity is capped by the variant's stock and `MAX_LINE_QTY`.
  - The picker uses native radio buttons in a `<fieldset>`, so arrow keys and announcements come from the browser.
- **Collections today:** "new arrivals" means badge `new` or created in the last 30 days; "sale" means it has a discount. The backend's `isNew` flag will replace the first rule (it's on the wish list).
- **Accessibility fixes:** a visually hidden `<h2>` keeps the heading order h1 → h2 → h3 above the cards. Footer column headings became `h2`. The filter nav is labelled "Filter by category" so it doesn't share a name with the navbar's "Categories" strip.

## Day 7: cart, wishlist, static pages, clean-up

**Built:**
- `/cart`, plus a `/checkout` stub
- `/wishlist`
- the `(legal)` pages: about, size-guide, shipping, returns, privacy, terms, faq, contact
- `/track-order`
- stub `/login` and `/profile` pages
- the clean-up pass and `frontend/STRUCTURE.md`

**Why it's built this way**

- **`/cart` is guest-accessible, as the plan suggested:** it's removed from `protectedRoutes` and the `proxy.ts` matcher. `/checkout` and `/profile` still redirect guests to `/login?returnTo=…`. Confirm this with the backend teammate (it's on the wish list).
- **Server shell, client view.** `/cart` and `/wishlist` are static pages whose content lives in localStorage. The heading is server HTML. The list is a client component that shows a skeleton until mount (`useHasMounted`), so the first client render matches the server's and there's no hydration error. The cart page reuses `CartLine`, so remove + Undo work exactly as in the drawer.
- **Wishlist via a Route Handler.** The store keeps only ids, so the page asks `GET /api/products?ids=` for the products. It fetches only ids it hasn't seen, so removing a heart needs no request, and ids that no longer exist are remembered as `null` so they aren't requested forever. `ProductCard` is imported there as client code: it's fine because it has nothing server-only in it.
- **`(legal)` route group:** one shared `layout.tsx` and one `LegalArticle` renderer for all text pages, with content in `data/legal/*.ts`. Shipping threshold, return window, contact and payment methods come from `lib/config`, so the copy can't drift from the rest of the site. The FAQ uses `<details>`/`<summary>`, which is interactive, accessible and needs no JavaScript.
- **No contact form and no fake tracking.** A form needs an endpoint. `/track-order` validates with zod + react-hook-form (the same setup as the auth schemas) and then says honestly that tracking is coming soon.
- **Clean-up results:**
  - No `#home`/`#footer` links, "Syara", `emerald`/`red-*` or `text-[…]` sizes left.
  - No `cn` package.
  - Every real `"use client"` file needs state, effects, handlers or browser APIs.
  - The mockup's drawer/toast/drop-in/badge-bounce animations were deleted (Sheet and sonner replaced them).
  - The unused auth helpers from the initial setup (`usePaginatedList`, `useResendTimer`, `lib/{error-utils,query-utils,timezone}`) were left alone: they predate the migration.

## How it was verified

`pnpm build && pnpm start`, then `playwright-core` + `axe-core` in headless Chromium at 375px and 1280px:

- **Accessibility:** zero axe violations of any severity on every route, and no horizontal scroll.
- **Links:** all 46 internal links on `/` resolve.
- **Redirects:** `/checkout` and `/profile` redirect guests to `/login`. `/products/unknown-slug` returns 404.
- **Flows:** add to bag (PDP, after picking a size), +1, remove, Undo; heart → `/wishlist` → un-heart; track-order errors and submit; filters, sort, `?q=` and Enter in search.
- **Errors:** no hydration or page errors. The only console errors are the auth refresh call failing because no backend is running.

## Left for you

1. **Open the PRs** in order: Day 5 → 6 → 7.
2. **Send the backend wish list** in `migration-plan.md`. It now also lists: products by ids, reviews by product, order tracking, delivery fees, the `/cart` access decision and a contact form endpoint.
3. **Confirm the placeholder business copy** marked `TODO(business)` in `data/legal/*.ts`: delivery times, return rules, privacy/terms (have those reviewed), and size charts.
4. **Write the Reflect answers and the week retro** in your `notes.md`. They're questions for you; nobody else can answer them.

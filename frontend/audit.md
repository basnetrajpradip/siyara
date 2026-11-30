# Siyara frontend audit

Date: 2026-11-21. Scope: the frontend work from Days 1–7 (`frontend/src`).

## How it was checked

- Read all ~7,400 lines in `frontend/src`.
- Ran `pnpm typecheck && pnpm lint && pnpm build`.
- Tested the production build (`pnpm start`) in headless Chromium at 375px and 1280px, with `playwright-core` + `axe-core`.
- Items marked **verified** were reproduced in the browser or with HTTP requests.

## Summary

The browsing half of the store is solid:

- All three checks pass and the build produces 29 routes.
- Redirects and 404s behave as designed.
- Search, filters and sort work.
- axe reports zero real violations on 9 routes at both widths, with no sideways scrolling. (It flagged 4 color-contrast issues on `/`, but they were review cards still fading in; after they finish, there are 0.)

The buying half doesn't exist yet: nobody can place an order, log in, or reach the "call us to order" fallback.

## Bugs

### Fix soon

1. **The product card adds a color the shopper never chose** (verified).
   - The jhumka card shows "3 colors" and an "Add to bag" button. The button silently adds the first color in stock (Ruby).
   - Cause: `CardAction` only checks for sizes (`needsSizeChoice`), not for more than one color (`src/components/products/product-card.tsx:141`).
   - Fix: items with several colors get the "Choose options" link to the product page too.

2. **Stock is capped for each add, not for the whole line** (verified).
   - Peach Anarkali in size S has 4 in stock. Adding 4 twice puts 8 in the bag, and the bag's + button stays enabled up to 10.
   - Cause: `BuyBox` caps a single add (`buy-box.tsx:35`), but `add()` sums lines with no stock limit (`src/store/use-cart-store.ts:51`), and `CartLine` uses `max={MAX_LINE_QTY}` (`src/components/cart/cart-line.tsx:71`).
   - Fix: store the variant's stock on the cart line and clamp to it.

3. **Guests hit a dead end at checkout** (verified).
   - Bag → Proceed to checkout → `proxy.ts` redirects to `/login`, which says "Accounts are coming soon… you don't need an account" and offers "Continue shopping".
   - Guests never see the checkout page's "call us to place your order" message, and `returnTo` is ignored.
   - Every visitor is a guest today, so nobody can get from the bag to an order.

4. **An expired login cookie locks people out of `/login`** (verified).
   - `src/proxy.ts:8` treats the mere presence of `frontend_refreshToken` as "logged in".
   - With an expired cookie, `/login` redirects to `/`, while the client store says "guest" and the account icon keeps pointing at `/login`.

5. **Expired promo copy is still live** (verified).
   - The placeholder promo ended 2026-11-15 and its section correctly disappeared.
   - But the hero badge "Festive Edit 2026 · Just launched" (`src/data/home/hero.ts`) and the marquee line "Festive Edit 2026 just landed" (`src/data/home/marquee.ts:8`) are hard-coded and still show.

6. **Social previews point at localhost** (verified).
   - `metadataBase` isn't set, so `og:image` is `http://localhost:3000/images/…`; the build warns about this.
   - Shared links on Facebook or WhatsApp will have no image. Set `metadataBase` in `src/app/layout.tsx`.

7. **The newsletter fakes success** (`src/components/navigation/newsletter-form.tsx:24`).
   - Real visitors are told "You're on the list" and nothing is saved.
   - It must not go to production like this: hide the form or wire it up first.

### Lower priority

8. **Review count contradicts the reviews section** (verified).
   - The banarasi product page says "4.8 (167 reviews)", and the link jumps to "No reviews yet" (7 of 8 products).
   - This is placeholder data, but the API contract has to compute `avgRating`/`reviewCount` from real reviews.

9. **An unknown category returns "All Products · 0 products" with status 200** (verified, `/products?category=bogus`).
   - The "All" pill isn't highlighted either.
   - Fix: call `notFound()` or ignore the bad slug.

10. **The wishlist drops everything past 60 items** (verified).
    - The route caps at 60 ids (`src/app/api/products/route.ts:5`), but `src/app/wishlist/_components/wishlist-view.tsx:42` marks every requested id as "doesn't exist".
    - With 61 saved items the page showed 0 cards while the badge said 61.

11. **The 404 page is unbranded and there's no error page.**
    - There's no `app/not-found.tsx`, so `/does-not-exist` shows Next's default "404: This page could not be found" (with two `<title>`s).
    - There's no `error.tsx` either. That matters as soon as the getters call a real API that can fail.

12. **The product description is hidden when there are no details.** It's rendered inside the `details.length > 0` block (`src/app/products/[slug]/page.tsx:108`).

13. **The breadcrumb skips the parent category** for products in child categories: Home › Silk Sarees, with no Sarees (`src/app/products/[slug]/page.tsx:64`). No placeholder product triggers this yet.

14. **Every page load calls `/auth/refresh` for every guest** (`src/components/providers/AuthProvider.tsx`). That's 7 `ERR_CONNECTION_REFUSED` console errors in one test run without a backend, and real wasted requests in production.

**Frontend-only and small:** 1, 2, 5, 6, 9, 10, 11, 12.
**Depend on backend decisions:** 3, 4, 7.

## Essential features still missing (frontend)

1. **Checkout**: address, delivery fee, promo-code field, payment choice (eSewa, Khalti, COD) and an order confirmation page. The promo copy says "enter it at checkout", but there's no field anywhere.
2. **Auth screens**: login, register, forgot password and OTP. The services and zod schemas already exist; the pages are stubs.
3. **Account area**: order history, order detail, saved addresses, profile edit.
4. **Pagination on `/products`**. `src/hooks/usePaginatedList.ts` exists but isn't used. It's needed as soon as the real catalog passes about 24 items.
5. **Real data wiring**: the whole site runs on 8 placeholder products. Product pages are prebuilt with no `revalidate`, so once the API is connected, prices and stock would stay frozen at build time.
6. **SEO basics**: `metadataBase`, `sitemap.ts`, `robots.ts` (both return 404 today), Product JSON-LD, canonical URLs, and OG/Twitter tags on the homepage.

Nice-to-have, not essential: price/size/color filters, a write-a-review form, image zoom, a WhatsApp button.

## Cleanup

- Unused dependencies: `embla-carousel-react`, `react-day-picker`, `@iconify/react`.
- `src/lib/timezone.ts` is Ayurdarpan clinic code, and it's the only reason `date-fns` and `date-fns-tz` are installed.
- Unused helpers from the initial setup: `useResendTimer`, `queryBuilder`, `handleError`. Keep `usePaginatedList` for pagination.
- `shadcn` is a CLI and belongs in devDependencies.
- `README.md` is create-next-app boilerplate.
- 13 `TODO`s remain, including 7 `TODO(business)` copy files and placeholder contact/social details in `src/lib/config.ts`.
- `migration-notes.md` (repo root) is still untracked.

## Next jobs for the backend developer

The `src/data/*/types.ts` files are the contract the frontend expects.

### P0: needed before anything can be sold

1. **Products API**
   - List endpoint with these params:
     - `category` (a parent includes its children)
     - `collection` (`new-arrivals` / `sale`)
     - `sort` (`featured` / `newest` / `price-asc` / `price-desc` / `rating`)
     - `q` and `page`/`limit`, with pagination metadata
   - Endpoints for one product by slug and for several by ids.
   - Product fields: `variants {id, size, color, colorHex, sku, stock}`, `badge`, `fabric`, `careInstructions`, `description`, and `avgRating`/`reviewCount` computed from reviews.
2. **Categories API** with `parentId`, `image` and `description`.
3. **Order creation** from `{productId, variantId, qty}[]`. The server must re-price and re-check stock (never trust the cart's `unitPrice`), apply the promo code and delivery fee, and return an order number.
4. **Payments**: eSewa/Khalti with server-side verification, plus COD.
5. **Auth cookie**: confirm that `frontend_refreshToken` is set where the Next.js host can read it (`proxy.ts` depends on that), and that a failed refresh clears it (bug 4).

### P1

- Coupon/promo module (`Promo {startsAt, endsAt, tiers}`) plus a validate-code endpoint
- The delivery-fee rule
- Order tracking by order number + phone
- Reviews by product (with city)
- Server cart, merged with the guest cart on login
- Wishlist for signed-in users
- Newsletter subscribe

### P2

- Contact-form endpoint
- Search across name, category and fabric
- Media upload (`uploadAvatarFile` in `src/services/userService.ts` is mocked)
- The real image host to replace `api.ayurdarpan.com` in `next.config.ts`
- Ayurdarpan leftovers in the schema

## Decisions the team needs to make

- **Guest checkout or login required?** Bug 3 depends on it. COD shoppers usually expect guest checkout.
- **Does `/cart` stay open to guests** once a server cart exists?

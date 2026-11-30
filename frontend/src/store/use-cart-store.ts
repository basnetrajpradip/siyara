import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

/** Most of one line a customer can order, even when more is in stock. */
export const MAX_LINE_QTY = 10

/**
 * One row in the bag. The ids are what checkout sends to the API. The rest is a snapshot
 * taken when the item was added, so the drawer can render from localStorage alone. The
 * server re-checks prices and stock at checkout, so a stale snapshot can't undercharge.
 */
export type CartLine = {
  productId: string
  /** null for products without variants */
  variantId: string | null
  qty: number
  name: string
  slug: string
  image: string
  size: string | null
  color: string | null
  /** what one unit costs (discounted price when on sale) */
  unitPrice: number
  /**
   * Units in stock when the item was added. Caps the line's quantity, so adding "4 of 4" twice
   * doesn't put 8 in the bag. Optional because carts saved before it existed don't have it.
   */
  stock?: number
}

type CartState = {
  items: CartLine[]
  /** adds `qty` to the matching line, or appends a new one */
  add: (line: Omit<CartLine, "qty">, qty?: number) => void
  remove: (key: string) => void
  /** puts a removed line back where it was (the toast's Undo) */
  restore: (line: CartLine, index: number) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
}

/** A product in two sizes is two lines, so a line is identified by product + variant. */
export const lineKey = (line: Pick<CartLine, "productId" | "variantId">) =>
  `${line.productId}:${line.variantId ?? "default"}`

/** The most this line can hold: the stock we know about, never more than MAX_LINE_QTY. */
export const lineMaxQty = (line: Pick<CartLine, "stock">) => Math.max(1, Math.min(MAX_LINE_QTY, line.stock ?? MAX_LINE_QTY))

const clampQty = (qty: number, max: number) => Math.min(max, Math.max(1, Math.floor(qty)))

export const useCartStore = create<CartState>()(
  // persist saves `items` to localStorage and reads them back on load. That read happens in
  // the browser only, so the server always renders an empty cart: read the count through
  // useHasMounted (see navbar-actions.tsx) to avoid a hydration mismatch.
  persist(
    (set) => ({
      items: [],

      add: (line, qty = 1) =>
        set((state) => {
          const key = lineKey(line)
          const existing = state.items.find((l) => lineKey(l) === key)
          if (existing) {
            return {
              // the newer stock figure wins: it's the one the shopper just saw
              items: state.items.map((l) =>
                l === existing ? { ...l, stock: line.stock, qty: clampQty(l.qty + qty, lineMaxQty(line)) } : l,
              ),
            }
          }
          return { items: [...state.items, { ...line, qty: clampQty(qty, lineMaxQty(line)) }] }
        }),

      remove: (key) => set((state) => ({ items: state.items.filter((l) => lineKey(l) !== key) })),

      restore: (line, index) =>
        set((state) => {
          if (state.items.some((l) => lineKey(l) === lineKey(line))) return state
          const items = [...state.items]
          items.splice(index, 0, line)
          return { items }
        }),

      setQty: (key, qty) =>
        set((state) => ({
          items: state.items.map((l) => (lineKey(l) === key ? { ...l, qty: clampQty(qty, lineMaxQty(l)) } : l)),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "siyara-cart",
      storage: createJSONStorage(() => localStorage),
      // only data is saved, never the functions
      partialize: (state) => ({ items: state.items }),
      // Bump this when CartLine changes shape in a way old carts can't satisfy, and add a
      // `migrate`. Adding the optional `stock` didn't need one: old lines just have no cap.
      version: 1,
    },
  ),
)

// Selectors: derived values are computed from `items`, never stored next to them, so they
// can't drift out of sync. A component re-renders only when the number it selects changes.
export const selectCartCount = (state: CartState) => state.items.reduce((sum, l) => sum + l.qty, 0)
export const selectSubtotal = (state: CartState) => state.items.reduce((sum, l) => sum + l.qty * l.unitPrice, 0)

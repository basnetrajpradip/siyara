import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

type WishlistState = {
  /** product ids, newest first */
  ids: string[]
  /** returns true when the product is now in the wishlist */
  toggle: (productId: string) => boolean
  remove: (productId: string) => void
}

// Guest wishlist in localStorage. When the wishlist module ships (backend wish list),
// signed-in users sync to the API; this store stays as the guest fallback.
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (productId) => {
        const wished = get().ids.includes(productId)
        set((state) => ({
          ids: wished ? state.ids.filter((id) => id !== productId) : [productId, ...state.ids],
        }))
        return !wished
      },

      remove: (productId) => set((state) => ({ ids: state.ids.filter((id) => id !== productId) })),
    }),
    {
      name: "siyara-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids }),
      version: 1,
    },
  ),
)

export const selectWishlistCount = (state: WishlistState) => state.ids.length

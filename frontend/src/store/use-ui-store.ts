import { create } from "zustand"

export type Overlay = "cart" | "search" | "menu"

type UiState = {
  /** one field instead of cartOpen/searchOpen/menuOpen: two overlays can never be open at once */
  overlay: Overlay | null
  open: (overlay: Overlay) => void
  close: () => void
}

// Not persisted: a refresh should never reopen a drawer. The navbar buttons call open(),
// and the overlays mounted once in app/layout.tsx read it. That's why the trigger and the
// drawer don't have to be parent and child.
export const useUiStore = create<UiState>()((set) => ({
  overlay: null,
  open: (overlay) => set({ overlay }),
  close: () => set({ overlay: null }),
}))

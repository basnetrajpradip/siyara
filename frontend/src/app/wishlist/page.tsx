import type { Metadata } from "next"
import { Container } from "@/components/layout/container"
import { WishlistView } from "./_components/wishlist-view"

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } }

export default function WishlistPage() {
  return (
    <main className="pt-8 pb-16 lg:pt-12 lg:pb-24">
      <Container>
        <p className="eyebrow">Saved for later</p>
        <h1 className="mt-1 text-h2 font-medium text-brand-800 sm:text-h1">Your Wishlist</h1>
        <WishlistView />
      </Container>
    </main>
  )
}

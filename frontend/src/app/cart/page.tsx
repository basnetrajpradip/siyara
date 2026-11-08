import type { Metadata } from "next"
import { Container } from "@/components/layout/container"
import { CartView } from "./_components/cart-view"

export const metadata: Metadata = {
  title: "Shopping Bag",
  // a bag is personal: nothing here for search engines
  robots: { index: false },
}

// A server shell around a client island. The heading and layout are static HTML; the lines
// live in localStorage, which only the browser can read, so <CartView /> renders them there.
export default function CartPage() {
  return (
    <main className="pt-8 pb-16 lg:pt-12 lg:pb-24">
      <Container>
        <h1 className="text-h2 font-medium text-brand-800 sm:text-h1">Shopping Bag</h1>
        <CartView />
      </Container>
    </main>
  )
}

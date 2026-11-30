import type { Metadata } from "next"
import { Playfair_Display, Jost, Pinyon_Script } from "next/font/google"
import { Toaster } from "sonner"
import "./globals.css"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { BackToTop } from "@/components/layout/back-to-top"
import { AnnouncementBar } from "@/components/navigation/announcement-bar"
import { Footer } from "@/components/navigation/footer"
import { MobileMenu } from "@/components/navigation/mobile-menu"
import { Navbar } from "@/components/navigation/navbar"
import { SearchDialog } from "@/components/search/search-dialog"
import AuthProvider from "@/components/providers/AuthProvider"
import { FREE_SHIPPING_THRESHOLD, SITE } from "@/lib/config"
import { formatRs } from "@/lib/format"

export const metadata: Metadata = {
  // Relative URLs in metadata (og:image: "/images/…") are resolved against this. Without it,
  // Next.js falls back to localhost and shared links on Facebook/WhatsApp show no picture.
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Women's Ethnic Wear in Nepal`,
    // Pages that export their own `title` (e.g. a product page) become "Royal Red Bridal Lehenga | Siyara"
    template: `%s | ${SITE.name}`,
  },
  description: `${SITE.description} Free delivery above ${formatRs(FREE_SHIPPING_THRESHOLD)}.`,
}

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jost",
  display: "swap",
})

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable} ${pinyon.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          {/* top-center: the bottom-right corner belongs to <BackToTop />. Sonner sets its own
              z-index in an unlayered stylesheet, which beats a Tailwind class, so the token from
              the stacking scale in globals.css goes in `style`. */}
          <Toaster richColors position="top-center" style={{ zIndex: "var(--z-toast)" }} />
          <AnnouncementBar />
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
          <BackToTop />
          {/* Overlays live here once, not inside the navbar: they're opened through the UI
              store from anywhere (navbar today, product cards on Day 4). */}
          <CartDrawer />
          <SearchDialog />
          <MobileMenu />
        </AuthProvider>
      </body>
    </html>
  )
}

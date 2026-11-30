import { Container } from "@/components/layout/container"

// (legal) is a route group: the parentheses group these pages in one folder and give them one
// shared layout, but stay out of the URL. app/(legal)/about/page.tsx is served at /about.
// This layout nests inside the root layout, so the navbar and footer still wrap it.
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="pt-10 pb-16 lg:pt-14 lg:pb-24">
      <Container className="max-w-3xl">{children}</Container>
    </main>
  )
}

import type { Metadata } from "next"
import { PackageSearch } from "lucide-react"
import { Container } from "@/components/layout/container"
import { TrackOrderForm } from "./_components/track-order-form"

export const metadata: Metadata = {
  title: "Track Order",
  description: "Check where your Siyara order is with your order number and phone.",
}

export default function TrackOrderPage() {
  return (
    <main className="py-12 lg:py-16">
      <Container className="max-w-lg">
        <span className="grid size-14 place-items-center rounded-full bg-blush-50">
          <PackageSearch className="size-6 text-brand-600" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-h2 font-medium text-brand-800 sm:text-h1">Track your order</h1>
        <p className="mt-2 text-body-lg text-text-secondary">
          Enter the order number from your confirmation SMS and the phone number you ordered with.
        </p>
        <TrackOrderForm />
      </Container>
    </main>
  )
}

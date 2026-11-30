import type { Metadata } from "next"
import { Mail, MapPin, Phone } from "lucide-react"
import { CONTACT, SITE } from "@/lib/config"
import { PageHeader } from "../_components/page-header"

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call, message or email ${SITE.name} about orders, sizes, returns or anything else.`,
}

// Every detail comes from lib/config, the same source as the footer. No contact form yet:
// it would need an endpoint (backend wish list), and a form that goes nowhere is worse than none.
export default function ContactPage() {
  const channels = [
    { icon: Phone, label: "Call or WhatsApp", value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: Mail, label: "Email", value: CONTACT.email, href: CONTACT.emailHref },
    { icon: MapPin, label: "Based in", value: CONTACT.address },
  ]

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Questions about an order, a size or a return? We're happy to help."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {channels.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="rounded-2xl border border-border-subtle bg-surface-card p-5">
            <Icon className="size-6 text-brand-600" aria-hidden="true" />
            <p className="mt-3 text-caption text-text-tertiary">{label}</p>
            {href ? (
              <a href={href} className="mt-1 block text-body-md font-semibold break-all">
                {value}
              </a>
            ) : (
              <p className="mt-1 text-body-md font-semibold text-text-primary">{value}</p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-body-md text-text-secondary">
        Have your order number ready if you&apos;re asking about an order; it&apos;s in your confirmation SMS.
      </p>
    </>
  )
}

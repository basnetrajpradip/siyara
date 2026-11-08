import Link from "next/link"
import { ArrowRight, Heart, Mail, MapPin, Phone } from "lucide-react"
import { FacebookIcon, InstagramIcon, TiktokIcon, YoutubeIcon } from "@/assets/icons"
import { Container } from "@/components/layout/container"
import { footerLinkGroups } from "@/data/navigation/footer-links"
import { CONTACT, PAYMENT_METHODS, SITE, SOCIALS } from "@/lib/config"
import { Logo } from "./logo"
import { NewsletterForm } from "./newsletter-form"

const socialLinks = [
  { label: "Facebook", href: SOCIALS.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: SOCIALS.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: SOCIALS.youtube, Icon: YoutubeIcon },
  { label: "TikTok", href: SOCIALS.tiktok, Icon: TiktokIcon },
]

// The base layer styles every <h2> as a large brand-colored serif heading, so these small labels
// override it. They are h2s (not h3s) because the footer sits right after the page content, and an
// h3 there would skip a level on pages without their own h2 (axe "heading-order").
const columnHeading = "font-sans text-overline text-gold-300 uppercase"

// Server Component: links, contact details and copy are static, so the whole footer ships as
// HTML. Only <NewsletterForm /> is a client island.
export function Footer() {
  return (
    <footer className="mt-auto bg-surface-inverse text-blush-100">
      {/* gold hairline */}
      <div aria-hidden="true" className="h-0.75 bg-linear-to-r from-transparent via-gold-500 to-transparent" />

      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr] lg:py-14">
        <div>
          <Logo variant="inverse" showTagline />
          <p className="mt-4 max-w-xs text-body-md text-blush-100/70">
            {SITE.name} is your destination for elegant ethnic wear and trendy fashion, made for you with love.
          </p>
          <ul className="mt-5 flex gap-2.5">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE.name} on ${label}`}
                  className="grid size-10 place-items-center rounded-full bg-white/10 text-blush-100 ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white hover:ring-brand-500 focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:outline-none motion-reduce:hover:translate-y-0"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <ul aria-label="Payment methods we accept" className="mt-5 flex flex-wrap gap-1.5">
            {PAYMENT_METHODS.map((method) => (
              <li
                key={method}
                className="rounded-md bg-white/10 px-2.5 py-1 text-caption tracking-wide text-white/80 ring-1 ring-white/10"
              >
                {method}
              </li>
            ))}
          </ul>
        </div>

        {footerLinkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className={columnHeading}>{group.title}</h2>
            <ul className="mt-4 space-y-1">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex min-h-8 items-center gap-1.5 text-body-md text-blush-100/75 transition-colors hover:text-white focus-visible:text-white focus-visible:underline focus-visible:outline-none"
                  >
                    <ArrowRight
                      className="size-3 -translate-x-1 text-brand-300 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                    <span className="-ml-4 transition-[margin] group-hover:ml-0 motion-reduce:transition-none">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className={columnHeading}>Contact Us</h2>
          <address className="mt-4 space-y-1 text-body-md text-blush-100/75 not-italic">
            <a href={CONTACT.phoneHref} className="flex min-h-8 items-center gap-2.5 text-blush-100/75 hover:text-white">
              <Phone className="size-4 shrink-0 text-brand-300" aria-hidden="true" /> {CONTACT.phone}
            </a>
            <a href={CONTACT.emailHref} className="flex min-h-8 items-center gap-2.5 break-all text-blush-100/75 hover:text-white">
              <Mail className="size-4 shrink-0 text-brand-300" aria-hidden="true" /> {CONTACT.email}
            </a>
            <p className="flex min-h-8 items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-brand-300" aria-hidden="true" /> {CONTACT.address}
            </p>
          </address>

          <h2 className={`${columnHeading} mt-6`}>Newsletter</h2>
          <p className="mt-2 text-body-sm text-blush-100/70">
            Get new arrivals, festive offers and members-only deals first.
          </p>
          <NewsletterForm />
        </div>
      </Container>

      <div className="border-t border-white/10 bg-black/25">
        <Container className="flex flex-col items-center justify-between gap-2 py-4 text-caption font-normal text-blush-100/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Designed with <Heart className="size-3.5 fill-brand-400 text-brand-400" aria-label="love" /> for our lovely
            customers
          </p>
        </Container>
      </div>
    </footer>
  )
}

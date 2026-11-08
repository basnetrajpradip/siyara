import Link from "next/link"
import { ArrowRight, BadgePercent } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/layout/reveal"
import { buttonVariants } from "@/components/ui/button"
import { getActivePromo } from "@/lib/promo"
import { cn } from "@/lib/utils"
import { PromoCountdown } from "./promo-countdown"
import { PromoTierCard } from "./promo-tier-card"

// An async Server Component that can render nothing: when no promo is running, getActivePromo()
// returns null and the section disappears from the HTML entirely, with no empty wrapper and no
// JavaScript. app/page.tsx revalidates hourly, so this check runs again at least once an hour.
export async function PromoSection() {
  const promo = await getActivePromo()
  if (!promo) return null

  const best = Math.max(...promo.tiers.map((t) => t.percentOff))

  return (
    <section aria-labelledby="promo-title" className="pt-4 lg:pt-8">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-ink-950 via-brand-800 to-brand-600 shadow-2xl shadow-brand-800/30">
            <div aria-hidden="true" className="petal-pattern absolute inset-0" />

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.4fr] lg:items-center lg:p-12">
              <div className="text-center lg:text-left">
                <p className="flex items-center justify-center gap-2 text-overline text-gold-300 uppercase lg:justify-start">
                  <BadgePercent className="size-4" aria-hidden="true" /> {promo.title}
                </p>
                {/* the h2 base style colors it brand-800, which would vanish on this background */}
                <h2 id="promo-title" className="mt-2 font-bold text-white">
                  Shop more, save more
                </h2>
                {/* The mockup said "applied automatically at checkout" next to codes you have to
                    copy. These are codes, so the copy says so. */}
                <p className="mx-auto mt-3 max-w-xs text-body-md text-white/80 lg:mx-0">
                  The bigger your order, the bigger the discount. Copy a code and enter it at checkout.
                </p>
                <PromoCountdown endsAt={promo.endsAt} />
                <Link
                  href="/products"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "group mt-6 bg-white text-brand-700 shadow-xl hover:bg-gold-200 hover:text-ink-900 focus-visible:ring-gold-300 focus-visible:ring-offset-brand-800",
                  )}
                >
                  Start shopping
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <ul aria-label="Discount codes" className="grid gap-6 sm:grid-cols-3 sm:gap-3">
                {promo.tiers.map((tier) => (
                  <PromoTierCard key={tier.code} tier={tier} highlight={tier.percentOff === best} />
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Stars } from "@/components/ui/stars"
import { hero, socialProof } from "@/data/home/hero"
import { cn } from "@/lib/utils"
import { TrustStrip } from "./trust-strip"

const cta =
  "inline-flex h-13 w-full items-center justify-center gap-2 rounded-full px-8 text-body-sm font-semibold tracking-widest uppercase transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"

// Server Component with no client islands at all: the whole hero arrives as HTML.
// No <Reveal> either: it's on screen at load, and fading in the LCP image would delay it.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* backdrop: one soft gradient + a faded dot grid (the mockup's blur blobs are dropped) */}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-cream-100 via-blush-50 to-cream-200" />
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_30%_40%,black,transparent)]"
      />

      <Container className="relative grid items-center gap-10 pt-10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:pt-14 lg:pb-16">
        <div className="text-center lg:pl-6 lg:text-left">
          <p className="eyebrow flex items-center justify-center gap-3 lg:justify-start">
            <span aria-hidden="true" className="hidden h-px w-8 bg-brand-300 lg:block" />
            {hero.eyebrow}
            <span aria-hidden="true" className="h-px w-8 bg-brand-300 lg:hidden" />
          </p>

          {/* size comes from the h1 base style in globals.css (h1 → display-1 on desktop) */}
          <h1 id="hero-title" className="mt-3 font-bold text-ink-900">
            {hero.title[0]}
            <br />
            <span className="relative inline-block text-brand-600">
              {hero.title[1]}
              {/* the gold "zari" underline: the one accent kept from the mockup's decoration */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-gold-400"
              >
                <path
                  d="M3 10C60 3 160 3 217 8"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-body-lg text-text-secondary lg:mx-0">{hero.subtitle}</p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href={hero.primaryCta.href}
              className={cn(cta, "group bg-brand-600 text-white shadow-lg shadow-brand-200 hover:bg-brand-700")}
            >
              {hero.primaryCta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className={cn(cta, "border border-ink-900/15 bg-white/70 text-ink-900 hover:border-brand-300 hover:text-brand-600")}
            >
              {hero.secondaryCta.label}
            </Link>
          </div>

          <div className="mt-7 flex items-center justify-center gap-3 lg:justify-start">
            <div aria-hidden="true" className="flex -space-x-2.5">
              {hero.avatars.map((src) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 rounded-full border-2 border-white object-cover shadow"
                />
              ))}
            </div>
            <div className="text-left">
              <Stars value={socialProof.rating} />
              <p className="text-caption text-text-secondary">
                <span className="font-semibold text-text-primary">{socialProof.rating}/5</span>, loved by{" "}
                {socialProof.customers} women
              </p>
            </div>
          </div>
        </div>

        {/* The arch frame. A fixed height per breakpoint reserves the space before the image
            arrives, so nothing below it jumps (no layout shift). */}
        <div className="relative mx-auto w-full max-w-105 lg:max-w-115">
          <div className="relative h-110 overflow-hidden rounded-t-full rounded-b-3xl border-6 border-white bg-blush-100 shadow-2xl shadow-brand-800/30 sm:h-130 lg:h-140">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              // the frame is at most 460px wide; on phones it's the screen width minus the gutter
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 420px, calc(100vw - 32px)"
              // Next 16 renamed `priority` to `preload`: it adds a <link rel="preload"> in the
              // <head> and skips lazy loading. Use it on the one image that is the LCP element.
              preload
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-brand-800/25 to-transparent"
            />
          </div>

          {hero.floatingBadges.map((badge, i) => (
            <div
              key={badge.title}
              className={cn(
                "absolute animate-float-soft",
                i === 0 ? "top-16 -left-4 sm:-left-10" : "-right-3 bottom-24 sm:-right-8",
              )}
              // inline, because animate-float-soft's `animation` shorthand would reset a class-based delay
              style={i === 0 ? undefined : { animationDelay: "1.4s" }}
            >
              <div className="flex items-center gap-2 rounded-2xl border border-white/60 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur">
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-8 place-items-center rounded-full",
                    i === 0 ? "bg-blush-100 text-brand-600" : "bg-gold-100 text-gold-600 [&_svg]:fill-gold-600",
                  )}
                >
                  <badge.icon className="size-4" />
                </span>
                <span className="text-left">
                  <span className="block text-caption font-semibold text-text-primary">{badge.title}</span>
                  <span className="block text-caption font-normal text-text-secondary">{badge.subtitle}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <TrustStrip />
    </section>
  )
}

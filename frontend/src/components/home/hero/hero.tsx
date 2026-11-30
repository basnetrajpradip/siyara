import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { hero } from "@/data/home/hero"
import { cn } from "@/lib/utils"
import { TrustStrip } from "./trust-strip"

// buttonVariants() is a plain function, so this Server Component styles its links with the same
// classes as <Button>, without shipping any JavaScript.
const cta = "w-full sm:w-auto"

// Server Component with no client islands at all: the whole hero arrives as HTML.
// No <Reveal> either: it's on screen at load, and fading in the LCP image would delay it.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-cream-100">
      <Container className="grid items-center gap-10 pt-10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:pt-14 lg:pb-16">
        <div className="text-center lg:pl-6 lg:text-left">
          <p className="eyebrow">{hero.eyebrow}</p>

          {/* size comes from the h1 base style in globals.css (h1 → display-1 on desktop) */}
          <h1 id="hero-title" className="mt-3 font-bold text-ink-900">
            {hero.title[0]}
            <br />
            <span className="text-brand-600">{hero.title[1]}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-body-lg text-text-secondary lg:mx-0">{hero.subtitle}</p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link href={hero.primaryCta.href} className={cn(buttonVariants({ size: "lg" }), cta, "group")}>
              {hero.primaryCta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <Link href={hero.secondaryCta.href} className={cn(buttonVariants({ variant: "outline", size: "lg" }), cta)}>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* The arch frame. A fixed height per breakpoint reserves the space before the image
            arrives, so nothing below it jumps (no layout shift). */}
        <div className="relative mx-auto h-110 w-full max-w-105 overflow-hidden rounded-t-full rounded-b-2xl bg-blush-100 sm:h-130 lg:h-140 lg:max-w-115">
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
        </div>
      </Container>

      <TrustStrip />
    </section>
  )
}

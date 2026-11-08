"use client"

import { useState } from "react"
import { Pause, Play } from "lucide-react"
import { marqueeItems } from "@/data/home/marquee"
import { cn } from "@/lib/utils"

// Client because of the pause button. That's the one accessibility rule a marquee can't skip:
// anything that moves for more than 5 seconds needs a way to stop it (WCAG 2.2.2), and hover
// alone doesn't help keyboard or touch users. The strings come from a static file, so making the
// whole ribbon client code costs a few hundred bytes.
export function MarqueeRibbon() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="relative border-y border-blush-100 bg-linear-to-r from-blush-50 via-white to-blush-50">
      <div className="overflow-hidden py-3 pr-14 motion-reduce:pr-0">
        {/* The list is rendered twice and slid by -50% (animate-marquee-x), so the loop is
            seamless. The copy is aria-hidden: screen readers hear each message once.
            Reduced motion: globals.css removes the animation, and the classes below turn the
            strip into a still, wrapped row without the copy or the button. */}
        <div
          data-paused={paused || undefined}
          className="flex w-max animate-marquee-x hover:paused data-paused:paused motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2"
        >
          <MarqueeList />
          <MarqueeList hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play announcements" : "Pause announcements"}
        className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700 shadow ring-1 ring-blush-100 transition-colors hover:bg-blush-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
    </div>
  )
}

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className={cn("flex shrink-0 items-center", hidden && "motion-reduce:hidden")}>
      {marqueeItems.map((item) => (
        <li key={item} className="flex items-center gap-8 pl-8 text-body-sm font-medium whitespace-nowrap text-brand-700">
          {item}
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold-400" />
        </li>
      ))}
    </ul>
  )
}

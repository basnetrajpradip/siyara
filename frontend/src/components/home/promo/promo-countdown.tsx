"use client"

import { useCountdown } from "@/hooks/use-countdown"

const pad = (n: number) => String(n).padStart(2, "0")

// The only part of the promo section that needs the browser: it reads the clock every second.
export function PromoCountdown({ endsAt }: { endsAt: string }) {
  const time = useCountdown(endsAt)

  // The offer ended while the page was open. The server stops rendering the section after
  // endsAt (getActivePromo() returns null); until the page is reloaded, just drop the timer.
  if (time?.done) return null

  const units = [
    { label: "Days", value: time?.days },
    { label: "Hours", value: time?.hours },
    { label: "Minutes", value: time?.minutes },
    { label: "Seconds", value: time?.seconds },
  ]

  return (
    <div className="mt-5">
      <p className="text-caption text-white/70">Offer ends in</p>
      {/* Hidden from screen readers: digits changing every second would be noise. They get the
          one-line summary below instead (minutes, not seconds), read when they reach it. */}
      <div aria-hidden="true" className="mt-2 flex justify-center gap-2 lg:justify-start">
        {units.map((unit) => (
          <div key={unit.label} className="min-w-15 rounded-xl bg-white/10 px-2 py-2 text-center ring-1 ring-white/20">
            <span className="block font-serif text-h4 text-white tabular-nums">
              {unit.value === undefined ? "--" : pad(unit.value)}
            </span>
            <span className="block text-overline font-medium tracking-normal text-white/70">{unit.label}</span>
          </div>
        ))}
      </div>
      {time && (
        <p className="sr-only">
          {time.days} days, {time.hours} hours and {time.minutes} minutes left
        </p>
      )}
    </div>
  )
}

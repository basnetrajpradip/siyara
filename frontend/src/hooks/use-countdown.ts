"use client"

import { useSyncExternalStore } from "react"

export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  /** true once `endsAt` has passed: hide the countdown, never restart it */
  done: boolean
}

// One shared clock for every countdown on the page: it ticks once a second while at least one
// component is subscribed, and stops when the last one unmounts.
function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000)
  return () => window.clearInterval(id)
}

// Whole seconds, so the snapshot stays the same value between ticks (React compares snapshots
// with Object.is; a new Date or object on every call would re-render forever).
const getSnapshot = () => Math.floor(Date.now() / 1000)

// The server doesn't know what time it is in the visitor's browser, and a prerendered page was
// built hours ago anyway. null means "not known yet": the server HTML and the first client
// render both show placeholders, so there's no hydration mismatch.
const getServerSnapshot = () => null

/**
 * Time left until `endsAt` (an ISO date from getActivePromo()), updated every second.
 * Returns null during server rendering and hydration.
 *
 * The mockup's countdown restarted from 23:59:59 whenever it reached zero: a fake deadline.
 * This one counts to a real date and reports `done` when it gets there.
 */
export function useCountdown(endsAt: string): Countdown | null {
  const nowSeconds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  if (nowSeconds === null) return null

  const left = Math.max(0, Math.floor(new Date(endsAt).getTime() / 1000) - nowSeconds)
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
    done: left === 0,
  }
}

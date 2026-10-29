import Link from "next/link"
import { SITE } from "@/lib/config"
import { cn } from "@/lib/utils"

type LogoProps = {
  /** "inverse" for dark backgrounds (the footer) */
  variant?: "default" | "inverse"
  /** the tagline is footer-only: in the header it made the mobile bar too tall */
  showTagline?: boolean
  className?: string
}

export function Logo({ variant = "default", showTagline = false, className }: LogoProps) {
  const inverse = variant === "inverse"

  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-linear-to-br from-brand-500 via-brand-600 to-brand-800 text-white shadow-md shadow-brand-200"
      >
        <span className="pt-1 font-script text-h3 leading-none">S</span>
        <span className="absolute inset-0 rounded-full ring-1 ring-white/30 ring-inset" />
      </span>
      <span className="leading-none">
        {/* the link's accessible name is this text: "Siyara" */}
        <span className={cn("block text-h2 leading-none", inverse ? "font-script text-white" : "logo")}>
          {SITE.name}
        </span>
        {showTagline && (
          <span className={cn("mt-1 block text-caption italic", inverse ? "text-blush-300" : "text-text-tertiary")}>
            {SITE.tagline}
          </span>
        )}
      </span>
    </Link>
  )
}

import Link from "next/link"
import { SITE } from "@/lib/config"
import { cn } from "@/lib/utils"

type LogoProps = {
  /** "inverse" for dark backgrounds (the footer) */
  variant?: "default" | "inverse"
  className?: string
}

export function Logo({ variant = "default", className }: LogoProps) {
  const inverse = variant === "inverse"

  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-10 place-items-center rounded-full",
          inverse ? "bg-white/10 text-white" : "bg-brand-700 text-white",
        )}
      >
        <span className="pt-1 font-script text-h3 leading-none">S</span>
      </span>
      {/* the link's accessible name is this text: "Siyara" */}
      <span className={cn("text-h2 leading-none", inverse ? "font-script text-white" : "logo")}>{SITE.name}</span>
    </Link>
  )
}

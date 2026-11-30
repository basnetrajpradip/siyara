import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// tailwind-merge doesn't know our custom type scale (globals.css), so it read `text-body-sm`
// as a text *color* and dropped it next to `text-ink-800`. Registering the sizes fixes that.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-1",
            "display-2",
            "h1",
            "h2",
            "h3",
            "h4",
            "body-lg",
            "body-md",
            "body-sm",
            "caption",
            "overline",
          ],
        },
      ],
      // the stacking scale from globals.css, so cn("z-header", "z-overlay") keeps only the last
      z: [{ z: ["floating", "header", "overlay", "toast"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(firstName?: string | null, lastName?: string | null) {
  const first = firstName?.[0] ?? ""
  const last = lastName?.[0] ?? ""
  return (first + last).toUpperCase() || "?"
}

export function formatDate(date: string | null | undefined, options: Intl.DateTimeFormatOptions) {
  if (!date) return null
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return null
  return new Intl.DateTimeFormat("en-US", options).format(parsed)
}

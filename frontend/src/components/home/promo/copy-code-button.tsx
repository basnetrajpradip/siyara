"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

type CopyCodeButtonProps = {
  code: string
  /** the highlighted tier sits on a light card, the others on the dark banner */
  tone: "light" | "dark"
}

// A client island: the Clipboard API only exists in the browser, and "Copied!" is state.
export function CopyCodeButton({ code, tone }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false)

  // Flip the label back after a moment. The cleanup clears the timer if the button unmounts
  // (or is clicked again) first, so no state update lands on an unmounted component.
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      toast.success("Code copied", { description: `Enter ${code} at checkout.` })
    } catch {
      // The clipboard can be blocked (permissions, an insecure origin). The mockup showed
      // "Copied!" anyway; say what happened and show the code instead.
      toast.error("Couldn't copy the code", { description: `Type ${code} at checkout.` })
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "mt-4 inline-flex h-11 items-center gap-2 rounded-full border border-dashed px-4 text-body-sm font-semibold tracking-wide transition-colors focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:outline-none active:scale-95 motion-reduce:active:scale-100",
        tone === "light"
          ? "border-gold-600/50 bg-gold-100 text-ink-900 hover:bg-gold-200"
          : "border-white/50 bg-white/10 text-white hover:bg-white/20",
      )}
    >
      {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      {code}
      <span className="sr-only">{copied ? ", copied" : ", copy code"}</span>
    </button>
  )
}

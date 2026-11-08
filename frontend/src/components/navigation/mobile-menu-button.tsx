"use client"

import { Menu } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useUiStore } from "@/store/use-ui-store"

// The smallest possible client island: one button that flips a store value. navbar.tsx stays a
// Server Component and just renders <MobileMenuButton />.
export function MobileMenuButton() {
  const open = useUiStore((s) => s.open)

  return (
    <button
      type="button"
      aria-label="Open menu"
      aria-haspopup="dialog"
      onClick={() => open("menu")}
      className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "-ml-2 lg:hidden")}
    >
      <Menu className="size-5" aria-hidden="true" />
    </button>
  )
}

// The store's promises, shown once: in the strip under the hero. Never comes from the API.
// Values come from lib/config, so changing the threshold or return window changes this copy too.
// Only facts a customer can check. "Premium quality" was dropped: every shop says it.
import { Banknote, MessageCircle, RotateCcw, Truck, type LucideIcon } from "lucide-react"
import { FREE_SHIPPING_THRESHOLD, RETURN_WINDOW_DAYS } from "@/lib/config"
import { formatRs } from "@/lib/format"

export type TrustItem = { icon: LucideIcon; label: string }

export const trustItems: TrustItem[] = [
  { icon: Truck, label: `Free delivery over ${formatRs(FREE_SHIPPING_THRESHOLD)}` },
  { icon: Banknote, label: "Cash on delivery, eSewa or Khalti" },
  { icon: RotateCcw, label: `${RETURN_WINDOW_DAYS}-day exchange` },
  { icon: MessageCircle, label: "Help choosing a size" },
]

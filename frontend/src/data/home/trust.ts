// The store's promises, shown once: in the strip under the hero. Never comes from the API.
// Values come from lib/config, so changing the threshold or return window changes this copy too.
//
// Day 5 merged the mockup's "Why choose Siyara?" section into this list. Both said quality,
// delivery and secure payments, so the page repeated itself. Only "Customer Support" was new;
// "Exciting Offers" was dropped because the promo section already makes that point.
import { Award, Headset, RotateCcw, ShieldCheck, Truck, type LucideIcon } from "lucide-react"
import { FREE_SHIPPING_THRESHOLD, RETURN_WINDOW_DAYS } from "@/lib/config"
import { formatRs } from "@/lib/format"

export type TrustItem = { icon: LucideIcon; title: string; subtitle: string }

export const trustItems: TrustItem[] = [
  { icon: Truck, title: "Free Delivery", subtitle: `On orders above ${formatRs(FREE_SHIPPING_THRESHOLD)}` },
  { icon: Award, title: "Premium Quality", subtitle: "Carefully selected fabrics" },
  { icon: RotateCcw, title: "Easy Returns", subtitle: `${RETURN_WINDOW_DAYS}-day returns & exchange` },
  { icon: ShieldCheck, title: "Secure Payments", subtitle: "eSewa, Khalti & COD" },
  { icon: Headset, title: "Real Support", subtitle: "Help with sizes & orders" },
]

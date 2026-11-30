// TODO(business): delivery times and areas are placeholders. Confirm them before launch.
import { FREE_SHIPPING_THRESHOLD } from "@/lib/config"
import { formatRs } from "@/lib/format"
import type { LegalPage } from "./legal-page"

export const shipping: LegalPage = {
  title: "Shipping Policy",
  description: `Free delivery across Nepal on orders above ${formatRs(FREE_SHIPPING_THRESHOLD)}. Here's how and when your order arrives.`,
  updatedAt: "2026-11-08",
  sections: [
    {
      heading: "Delivery charges",
      paragraphs: [
        `Orders of ${formatRs(FREE_SHIPPING_THRESHOLD)} or more ship free anywhere in Nepal. For smaller orders, the delivery charge for your address is shown at checkout before you pay.`,
      ],
    },
    {
      heading: "Delivery times",
      list: [
        "Inside Kathmandu Valley: usually 1–3 working days",
        "Outside the valley: usually 3–7 working days, depending on the courier route",
        "Festival weeks can add a day or two; we'll tell you if your order is affected",
      ],
    },
    {
      heading: "Tracking your order",
      paragraphs: [
        "Once your order ships we send your order number by SMS. Use it on the Track Order page, or call us and we'll check for you.",
      ],
    },
    {
      heading: "Cash on Delivery",
      paragraphs: ["Cash on Delivery is available across our delivery areas. Please keep the exact amount ready when possible."],
    },
  ],
}

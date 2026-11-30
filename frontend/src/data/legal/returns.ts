// TODO(business): conditions are placeholders. Confirm the real return and exchange rules.
import { RETURN_WINDOW_DAYS } from "@/lib/config"
import type { LegalPage } from "./legal-page"

export const returns: LegalPage = {
  title: "Returns & Exchange",
  description: `Changed your mind or need another size? You have ${RETURN_WINDOW_DAYS} days from delivery to return or exchange.`,
  updatedAt: "2026-11-08",
  sections: [
    {
      heading: `${RETURN_WINDOW_DAYS}-day returns`,
      paragraphs: [
        `You can return or exchange an item within ${RETURN_WINDOW_DAYS} days of delivery. Contact us with your order number and we'll arrange a pickup or tell you where to send it.`,
      ],
    },
    {
      heading: "What can be returned",
      list: [
        "Unworn, unwashed items with all tags attached",
        "Items in their original packaging",
        "Sale items can be exchanged for another size or color",
      ],
    },
    {
      heading: "What can't be returned",
      list: [
        "Earrings and other jewellery, for hygiene reasons",
        "Blouses or outfits that were altered or custom stitched",
      ],
    },
    {
      heading: "Refunds",
      paragraphs: [
        "Once we receive and check the item, we refund the amount to your original payment method (or by bank transfer for Cash on Delivery orders) within 5–7 working days.",
      ],
    },
  ],
}

// TODO(business): a starting point, not legal advice. Have it reviewed before launch.
import { SITE } from "@/lib/config"
import type { LegalPage } from "./legal-page"

export const terms: LegalPage = {
  title: "Terms & Conditions",
  description: `The terms that apply when you shop at ${SITE.name}.`,
  updatedAt: "2026-11-08",
  sections: [
    {
      heading: "Orders",
      paragraphs: [
        "An order is confirmed once we accept it and send you a confirmation. If an item turns out to be out of stock, we'll contact you and refund anything you've paid for it.",
      ],
    },
    {
      heading: "Prices and offers",
      paragraphs: [
        "Prices are in Nepali rupees and include taxes. Discount codes apply to the order total shown at checkout, cannot be combined unless stated, and expire at the end date shown with the offer.",
      ],
    },
    {
      heading: "Colors and sizes",
      paragraphs: [
        "We photograph every piece carefully, but screens show colors differently. Please check the size guide before ordering; our returns and exchange policy covers the rest.",
      ],
    },
    {
      heading: "Returns",
      paragraphs: ["Returns and exchanges follow our Returns & Exchange policy."],
    },
  ],
}

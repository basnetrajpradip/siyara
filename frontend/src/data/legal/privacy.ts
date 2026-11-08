// TODO(business): a starting point, not legal advice. Have it reviewed before launch.
import { CONTACT, SITE } from "@/lib/config"
import type { LegalPage } from "./legal-page"

export const privacy: LegalPage = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your personal information.`,
  updatedAt: "2026-11-08",
  sections: [
    {
      heading: "What we collect",
      list: [
        "Your name, phone number, email and delivery address when you order or create an account",
        "Your order history, so we can help with deliveries, returns and exchanges",
        "Your bag and wishlist, saved in your own browser until you sign in",
      ],
    },
    {
      heading: "How we use it",
      list: [
        "To deliver your orders and contact you about them",
        "To answer your questions and handle returns",
        "To send offers and new arrivals, only if you subscribe (unsubscribe any time)",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "Only the couriers and payment providers needed to complete your order. We never sell your information.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [`To see, correct or delete your information, email us at ${CONTACT.email}.`],
    },
  ],
}

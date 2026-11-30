// Frequently asked questions. Answers read the business facts from lib/config, so they can't
// drift from the rest of the site. TODO(business): confirm the answers.
import { CONTACT, FREE_SHIPPING_THRESHOLD, PAYMENT_METHODS, RETURN_WINDOW_DAYS } from "@/lib/config"
import { formatRs } from "@/lib/format"

export type FaqGroup = { title: string; items: { question: string; answer: string }[] }

export const faqGroups: FaqGroup[] = [
  {
    title: "Orders & delivery",
    items: [
      {
        question: "Is delivery free?",
        answer: `Yes, for orders of ${formatRs(FREE_SHIPPING_THRESHOLD)} or more anywhere in Nepal. Smaller orders show their delivery charge at checkout.`,
      },
      {
        question: "How long does delivery take?",
        answer: "Usually 1–3 working days inside Kathmandu Valley and 3–7 working days elsewhere.",
      },
      {
        question: "How can I track my order?",
        answer: "Use the order number from your confirmation SMS on the Track Order page, or call us.",
      },
    ],
  },
  {
    title: "Payments",
    items: [
      { question: "Which payment methods do you accept?", answer: `${PAYMENT_METHODS.join(", ")}.` },
      {
        question: "How do discount codes work?",
        answer: "Copy a code from an offer and enter it at checkout. The order total has to reach the amount shown with the code.",
      },
    ],
  },
  {
    title: "Sizes, returns & exchange",
    items: [
      {
        question: "How do I find my size?",
        answer: `Check the size guide on each product page. Still unsure? Call or WhatsApp us on ${CONTACT.phone} and we'll help.`,
      },
      {
        question: "Can I return or exchange an item?",
        answer: `Yes, within ${RETURN_WINDOW_DAYS} days of delivery, as long as it's unworn with tags attached. See Returns & Exchange for details.`,
      },
    ],
  },
]

// TODO(business): placeholder story, written from the mockup's copy. Replace with the real one.
import { SITE } from "@/lib/config"
import type { LegalPage } from "./legal-page"

export const about: LegalPage = {
  title: `About ${SITE.name}`,
  description: `${SITE.name} brings handpicked sarees, kurtis, lehengas and accessories to women across Nepal.`,
  sections: [
    {
      heading: "Our story",
      paragraphs: [
        `${SITE.name} started with a simple idea: ethnic wear in Nepal should be easy to find, easy to trust and a joy to wear. We handpick every piece for its fabric, finish and fit, so you can shop online with the same confidence as in a store.`,
        "From everyday kurtis to bridal lehengas, our collection is made for the moments that matter: office days, festivals, weddings and everything in between.",
      ],
    },
    {
      heading: "What we promise",
      list: [
        "Fabric we'd wear ourselves, checked before it ships",
        "Honest photos and sizes, with help on call or WhatsApp when you're unsure",
        "Delivery across Nepal, with Cash on Delivery available",
        "Easy returns and exchanges if something isn't right",
      ],
    },
  ],
}

// Homepage hero copy. Never comes from the API.
//
// Keep it specific: what the shop sells, where it ships, how people pay. Dated campaign copy
// ("Festive Edit 2026, just launched") belongs in the promo, which hides itself after `endsAt`;
// written here it stays on the page after the campaign ends.

export type HeroContent = {
  eyebrow: string
  /** rendered on two lines; the second is highlighted */
  title: [string, string]
  subtitle: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  image: { src: string; alt: string }
}

export const hero: HeroContent = {
  eyebrow: "Sarees · Kurtis · Lehengas",
  title: ["Ethnic wear,", "picked in Kathmandu"],
  subtitle:
    "We choose every piece ourselves and check the stitching before it ships. Delivered anywhere in Nepal, and you can pay when it arrives.",
  primaryCta: { label: "Shop new arrivals", href: "/products?collection=new-arrivals" },
  secondaryCta: { label: "Browse everything", href: "/products" },
  image: { src: "/images/hero-model.jpg", alt: "Model wearing a blush pink Siyara saree" },
}

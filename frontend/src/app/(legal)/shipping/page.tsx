import type { Metadata } from "next"
import { shipping } from "@/data/legal/shipping"
import { LegalArticle } from "../_components/legal-article"

export const metadata: Metadata = { title: shipping.title, description: shipping.description }

export default function Page() {
  return <LegalArticle page={shipping} />
}

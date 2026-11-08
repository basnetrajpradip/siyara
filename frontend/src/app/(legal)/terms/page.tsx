import type { Metadata } from "next"
import { terms } from "@/data/legal/terms"
import { LegalArticle } from "../_components/legal-article"

export const metadata: Metadata = { title: terms.title, description: terms.description }

export default function Page() {
  return <LegalArticle page={terms} />
}

import type { Metadata } from "next"
import { privacy } from "@/data/legal/privacy"
import { LegalArticle } from "../_components/legal-article"

export const metadata: Metadata = { title: privacy.title, description: privacy.description }

export default function Page() {
  return <LegalArticle page={privacy} />
}

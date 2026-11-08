import type { Metadata } from "next"
import { about } from "@/data/legal/about"
import { LegalArticle } from "../_components/legal-article"

export const metadata: Metadata = { title: about.title, description: about.description }

export default function Page() {
  return <LegalArticle page={about} />
}

import type { Metadata } from "next"
import { returns } from "@/data/legal/returns"
import { LegalArticle } from "../_components/legal-article"

export const metadata: Metadata = { title: returns.title, description: returns.description }

export default function Page() {
  return <LegalArticle page={returns} />
}

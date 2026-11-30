import type { Metadata } from "next"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { faqGroups } from "@/data/legal/faq"
import { PageHeader } from "../_components/page-header"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about delivery, payments, sizes, returns and exchange at Siyara.",
}

// <details>/<summary> is a disclosure widget built into HTML: it opens, closes, works with the
// keyboard and announces its state to screen readers, with no JavaScript and no "use client".
export default function FaqPage() {
  return (
    <>
      <PageHeader title="Frequently Asked Questions" description="Quick answers to what customers ask us most." />
      {faqGroups.map((group) => (
        <section key={group.title} className="mt-8">
          <h2 className="text-h4 font-semibold text-text-primary sm:text-h4">{group.title}</h2>
          <div className="mt-3 divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface-card">
            {group.items.map((item) => (
              <details key={item.question} className="group px-5">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-body-lg font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 text-brand-600 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="pb-4 text-body-md text-text-secondary">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-10 text-body-md text-text-secondary">
        Still have a question?{" "}
        <Link href="/contact" className="font-medium underline underline-offset-4">
          Contact us
        </Link>
        .
      </p>
    </>
  )
}

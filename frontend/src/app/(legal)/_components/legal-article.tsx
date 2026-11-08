import type { LegalPage } from "@/data/legal/legal-page"
import { PageHeader } from "./page-header"

// One renderer for every text page in the group (about, shipping, returns, privacy, terms).
// Pages pass data from data/legal/*.ts; the markup and styles live only here.
export function LegalArticle({ page }: { page: LegalPage }) {
  return (
    <article>
      <PageHeader title={page.title} description={page.description} updatedAt={page.updatedAt} />
      {page.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          {/* the h2 base style is the homepage section size; these are smaller sub-headings */}
          <h2 className="text-h4 font-semibold text-text-primary sm:text-h4">{section.heading}</h2>
          {section.paragraphs?.map((p) => (
            <p key={p} className="mt-3 text-body-lg text-text-secondary">
              {p}
            </p>
          ))}
          {section.list && (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body-lg text-text-secondary marker:text-brand-400">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  )
}

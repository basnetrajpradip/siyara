// The shape every page in app/(legal)/ renders. Static content: it never comes from the API.
// If the business later wants to edit these without a deploy, they'd move to a CMS, not the API.

export type LegalSection = {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export type LegalPage = {
  title: string
  /** <meta name="description"> and the lead paragraph */
  description: string
  /** ISO date, shown as "Last updated" on policy pages */
  updatedAt?: string
  sections: LegalSection[]
}

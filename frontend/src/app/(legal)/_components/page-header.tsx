type PageHeaderProps = {
  title: string
  description: string
  /** ISO date */
  updatedAt?: string
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" })

export function PageHeader({ title, description, updatedAt }: PageHeaderProps) {
  return (
    <header className="border-b border-border-subtle pb-6">
      <h1 className="text-h2 font-medium text-brand-800 sm:text-h1">{title}</h1>
      <p className="mt-3 text-body-lg text-text-secondary">{description}</p>
      {updatedAt && (
        <p className="mt-2 text-caption font-normal text-text-tertiary">
          Last updated <time dateTime={updatedAt}>{dateFormat.format(new Date(updatedAt))}</time>
        </p>
      )}
    </header>
  )
}

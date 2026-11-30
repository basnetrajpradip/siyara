import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type EmptyStateProps = {
  icon: LucideIcon
  title: string
  description?: ReactNode
  /** buttons or links, laid out in a row */
  actions?: ReactNode
  /**
   * "page" when the empty state *is* the page (404, error, stubs): the title becomes the
   * page's <h1>. "inline" inside a page that already has one (empty bag, no results).
   */
  variant?: "page" | "inline"
  className?: string
}

// One component for "nothing here" moments: 404s, the error page, an empty bag or wishlist,
// no search results, and the stub pages. They used to be six hand-copied blocks that had
// started to drift (different icon sizes, boxes on some and not others).
//
// No "use client" and no hooks, so Server and Client Components can both render it.
export function EmptyState({ icon: Icon, title, description, actions, variant = "inline", className }: EmptyStateProps) {
  const isPage = variant === "page"
  const Title = isPage ? "h1" : "p"

  return (
    <div className={cn("flex flex-col items-center text-center", isPage ? "py-20" : "py-14", className)}>
      <Icon className={cn("text-brand-400", isPage ? "size-10" : "size-8")} strokeWidth={1.5} aria-hidden="true" />
      <Title
        className={cn(
          "mt-4 font-serif text-text-primary",
          isPage ? "text-h2 font-medium sm:text-h1" : "text-h4",
        )}
      >
        {title}
      </Title>
      {description && (
        <div className={cn("mt-2 max-w-md text-text-secondary", isPage ? "text-body-lg" : "text-body-md")}>
          {description}
        </div>
      )}
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  )
}

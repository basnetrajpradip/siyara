"use client"

import { useEffect } from "react"
import Link from "next/link"
import { RefreshCw, TriangleAlert } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Button, buttonVariants } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"

type ErrorPageProps = {
  /** `digest` is a hash of the server error: the real message stays in the server logs */
  error: Error & { digest?: string }
  /** re-renders the part of the page that failed, without a full reload */
  reset: () => void
}

// An error boundary for every page. If rendering throws (say the products API is down once
// the getters call it), Next.js shows this in place of the page instead of a blank screen.
// It must be a Client Component: error boundaries catch errors in the browser, and `reset`
// is a function the browser calls.
//
// It sits *inside* the root layout, so it can't catch errors thrown by layout.tsx itself.
// That's what app/global-error.tsx is for, if it's ever needed.
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Swap for an error tracker (Sentry etc.) when there is one.
    console.error(error)
  }, [error])

  return (
    <main>
      <Container>
        <EmptyState
          variant="page"
          icon={TriangleAlert}
          title="Something went wrong"
          description={
            <>
              This page didn&apos;t load properly. Trying again usually fixes it.
              {error.digest && <span className="mt-2 block text-caption text-text-tertiary">Error code: {error.digest}</span>}
            </>
          }
          actions={
            <>
              <Button onClick={reset}>
                <RefreshCw aria-hidden="true" />
                Try again
              </Button>
              <Link href="/" className={buttonVariants({ variant: "outline" })}>
                Go to the homepage
              </Link>
            </>
          }
        />
      </Container>
    </main>
  )
}

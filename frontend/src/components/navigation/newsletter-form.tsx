"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Check, Loader2, Send } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { cn } from "@/lib/utils"

const schema = z.object({
  email: z.email("Please enter a valid email address."),
})

type NewsletterValues = z.infer<typeof schema>

// The only client part of the footer. Validation errors show inline under the input (not in a
// toast), next to the field they're about, and are announced through role="alert".
export function NewsletterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<NewsletterValues>({ resolver: zodResolver(schema) })

  async function onSubmit() {
    // TODO: POST to the newsletter endpoint once it exists (backend wish list).
    // Until then, pretend the request took a moment and succeeded.
    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  if (isSubmitSuccessful) {
    return (
      <p
        role="status"
        className="mt-3 flex items-center gap-2 rounded-xl bg-success-900/40 px-4 py-3 text-body-sm font-medium text-success-200 ring-1 ring-success-400/30"
      >
        <Check className="size-4" aria-hidden="true" /> You&apos;re on the list. Welcome to Siyara!
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-3">
      <div
        className={cn(
          "flex overflow-hidden rounded-xl bg-white shadow-lg shadow-black/20 ring-2 focus-within:ring-gold-400",
          errors.email ? "ring-error-400" : "ring-transparent",
        )}
      >
        <input
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          aria-label="Email address"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "newsletter-error" : undefined}
          className="h-11 w-full bg-transparent px-4 text-body-md text-text-primary outline-none placeholder:text-text-tertiary"
          {...register("email")}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={isSubmitting}
          className="btn-shine grid w-14 shrink-0 place-items-center bg-brand-600 text-white transition-colors hover:bg-brand-700 focus-visible:bg-brand-700 focus-visible:outline-none disabled:opacity-70"
        >
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {errors.email && (
        <p id="newsletter-error" role="alert" className="mt-2 text-caption text-error-300">
          {errors.email.message}
        </p>
      )}
    </form>
  )
}

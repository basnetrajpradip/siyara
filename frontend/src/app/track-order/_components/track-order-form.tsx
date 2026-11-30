"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/config"
import { cn } from "@/lib/utils"
import { trackOrderSchema, type TrackOrderInput } from "@/validation/track-order.validation"

const input =
  "mt-1.5 h-12 w-full rounded-xl border border-border-default bg-surface-card px-4 text-body-lg text-text-primary placeholder:text-text-tertiary focus-visible:border-brand-400 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none aria-invalid:border-error-600"

// UI only: there's no order-tracking endpoint yet (backend wish list). The form validates with
// the same zod + react-hook-form setup as the auth forms, so wiring it up later only changes
// onSubmit.
export function TrackOrderForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TrackOrderInput>({ resolver: zodResolver(trackOrderSchema) })

  async function onSubmit(values: TrackOrderInput) {
    // TODO: call the tracking endpoint when it exists.
    toast.info("Online tracking is coming soon", {
      description: `Call or WhatsApp ${CONTACT.phone} with order ${values.orderNumber} and we'll check it for you.`,
    })
  }

  return (
    // noValidate: zod shows our messages instead of the browser's own bubbles
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
      <Field label="Order number" error={errors.orderNumber?.message} id="orderNumber">
        <input
          id="orderNumber"
          autoComplete="off"
          placeholder="e.g. SY-10234"
          aria-invalid={errors.orderNumber ? true : undefined}
          aria-describedby={errors.orderNumber ? "orderNumber-error" : undefined}
          className={input}
          {...register("orderNumber")}
        />
      </Field>
      <Field label="Phone number" error={errors.phone?.message} id="phone">
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98XXXXXXXX"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={input}
          {...register("phone")}
        />
      </Field>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        Track order
      </Button>
    </form>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-body-sm font-semibold text-text-primary">
        {label}
      </label>
      {children}
      <p id={`${id}-error`} role="alert" className={cn("mt-1.5 text-body-sm text-error-700", !error && "sr-only")}>
        {error}
      </p>
    </div>
  )
}

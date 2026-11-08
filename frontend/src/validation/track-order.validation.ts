import { z } from "zod"

// Nepali mobile numbers: 10 digits starting with 9 (an optional +977 in front is allowed).
const nepaliPhone = /^(\+?977[- ]?)?9\d{9}$/

export const trackOrderSchema = z.object({
  orderNumber: z.string().trim().min(4, "Enter the order number from your confirmation SMS"),
  phone: z
    .string()
    .trim()
    .regex(nepaliPhone, "Enter the 10-digit mobile number you ordered with"),
})

export type TrackOrderInput = z.infer<typeof trackOrderSchema>

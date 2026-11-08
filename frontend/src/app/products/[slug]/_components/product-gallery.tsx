"use client"

import { useState } from "react"
import Image from "next/image"
import type { ProductMedia } from "@/data/products/types"
import { cn } from "@/lib/utils"

type ProductGalleryProps = {
  media: ProductMedia[]
  productName: string
}

// Client because the selected image is state. The first image is rendered on the server
// anyway (Client Components are still server-rendered to HTML), so the page doesn't wait
// for JavaScript before showing it.
export function ProductGallery({ media, productName }: ProductGalleryProps) {
  const images = media.filter((m) => m.media.type === "IMAGE")
  const [index, setIndex] = useState(() => Math.max(0, images.findIndex((m) => m.isPrimary)))
  const current = images[index]

  if (!current) {
    return <div className="aspect-3/4 rounded-3xl bg-blush-50" />
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse">
      <div className="relative aspect-3/4 flex-1 overflow-hidden rounded-3xl border border-border-subtle bg-blush-50">
        <Image
          src={current.media.url}
          alt={current.media.alt ?? productName}
          fill
          // half the 1280px container on desktop, the full width (minus gutter) on phones
          sizes="(min-width: 1024px) 600px, calc(100vw - 32px)"
          // the LCP element of this page
          preload
          className="object-cover object-top"
        />
      </div>

      {/* Thumbnails only when there's something to switch between. */}
      {images.length > 1 && (
        <ul aria-label="Product images" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
          {images.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-pressed={i === index}
                className={cn(
                  "relative block h-24 w-18 overflow-hidden rounded-xl border-2 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  i === index ? "border-brand-600" : "border-transparent hover:border-brand-200",
                )}
              >
                <Image src={item.media.url} alt="" fill sizes="72px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

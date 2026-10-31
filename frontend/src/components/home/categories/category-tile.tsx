import Image from "next/image"
import Link from "next/link"
import type { Category } from "@/data/categories/types"

// Links use the same `?category=` param as data/navigation/main-nav.ts, so landing on
// /products?category=sarees lights up "Sarees" in the navbar (NavLink matches the query too).
export function CategoryTile({ category }: { category: Category }) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="group block rounded-t-full rounded-b-2xl text-center focus-visible:outline-none"
    >
      <div className="relative aspect-3/4 overflow-hidden rounded-t-full rounded-b-2xl border border-border-subtle bg-blush-50 shadow-sm transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:shadow-brand-200 group-hover:ring-2 group-hover:ring-gold-400/60 group-focus-visible:ring-2 group-focus-visible:ring-ring motion-reduce:group-hover:translate-y-0">
        {category.image && (
          <Image
            src={category.image}
            // alt="": the category name below is the link text; reading it twice adds nothing
            alt=""
            fill
            // 148px tiles in the phone scroller, then 4 columns of the 1280px container
            sizes="(min-width: 1280px) 296px, (min-width: 640px) 25vw, 148px"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </div>
      <p className="mt-3 text-body-md font-semibold text-text-primary transition-colors group-hover:text-brand-600">
        {category.name}
      </p>
      {category.description && <p className="text-caption font-normal text-text-secondary">{category.description}</p>}
    </Link>
  )
}

import type { SuggestedProduct } from "@/data/product/products"

import RuleHeading from "@/components/RuleHeading"

import SuggestedProductCard from "./SuggestedProductCard"

type SuggestedProductsSectionProps = {
  products: SuggestedProduct[]
}

export default function SuggestedProductsSection({
  products,
}: SuggestedProductsSectionProps) {
  if (products.length === 0) return null

  return (
    <section className="flex flex-col gap-4 xl:gap-6">
      <RuleHeading title="Vous aimez aussi" className="px-5 md:px-0" />
      <ul className="flex gap-4 overflow-x-auto pb-6 pl-5 md:overflow-visible md:pl-0 xl:gap-6">
        {products.map((product) => (
          <li
            key={product.slug}
            className="w-40 shrink-0 md:w-45 xl:w-66"
          >
            <SuggestedProductCard {...product} />
          </li>
        ))}
      </ul>
    </section>
  )
}

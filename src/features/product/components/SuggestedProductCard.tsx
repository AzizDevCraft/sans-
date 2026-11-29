import Image from "next/image"

import type { SuggestedProduct } from "@/data/product/products"

import { Button } from "@/components/ui/button"

import { formatPrice } from "../lib/format-price"

// TODO(cart): ajout panier + retrait de la carte (reporté avec le panier)
export default function SuggestedProductCard({
  title,
  price,
  unitCount,
  image,
}: SuggestedProduct) {
  return (
    <article className="flex w-full flex-col">
      <div className="relative h-30 overflow-hidden rounded-t-xl xl:h-50">
        <Image
          src={image.url}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1280px) 264px, (min-width: 744px) 180px, 160px"
          className="size-full object-cover"
        />
        <span className="absolute top-3.5 right-3.5 inline-flex items-center rounded-full bg-muted px-2 text-xs leading-4.5 font-medium text-foreground xl:text-base xl:leading-6.4">
          {formatPrice(price, unitCount)}
        </span>
      </div>

      <div className="flex h-32 flex-col justify-between gap-6 rounded-b-xl bg-background p-3 shadow-base">
        <h3 className="line-clamp-2 text-xs leading-3.75 font-medium text-foreground xl:text-base xl:leading-6.4 xl:font-semibold">
          {title}
        </h3>
        <Button
          variant="secondary"
          fullWidth
          className="h-10 rounded-sm bg-secondary-soft px-4.5 text-base font-semibold text-secondary-soft-foreground hover:bg-secondary-soft/80"
        >
          Ajouter
        </Button>
      </div>
    </article>
  )
}

import Image from "next/image"

import PlusIcon from "@/components/icons/PlusIcon"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/format-price"

import type { BestSellerProduct } from "../lib/types"

interface BestSellerSuggestionProps {
  product: BestSellerProduct
  onAdd: (product: BestSellerProduct) => void
}

// TODO(logic-builder): brancher le store (+1 unité) et le choix du premier produit absent du panier
export default function BestSellerSuggestion({
  product,
  onAdd,
}: BestSellerSuggestionProps) {
  const { name, price, unitCount, image } = product

  return (
    <div className="flex min-h-22.5 w-full items-center justify-between gap-1 rounded-md border border-dashed border-card-foreground bg-card py-5 pr-2.5 pl-3">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="relative size-12.5 shrink-0 overflow-hidden rounded-sm">
          <Image
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="50px"
            className="size-full object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate text-base leading-[1.3] font-semibold text-primary-foreground">
            Notre Best Sellers
          </p>
          <p className="truncate text-xs leading-[1.3] text-muted-foreground">
            {name} · {formatPrice(price, unitCount)}
          </p>
        </div>
      </div>

      <Button
        type="button"
        onClick={() => onAdd(product)}
        className="h-10 shrink-0 gap-1 rounded-full bg-primary-foreground px-3 py-2 text-base leading-[1.3] font-semibold text-card hover:bg-primary-foreground"
      >
        <span className="flex size-6 items-center justify-center">
          <PlusIcon aria-hidden className="size-3.5 text-primary" />
        </span>
        Ajouter
      </Button>
    </div>
  )
}

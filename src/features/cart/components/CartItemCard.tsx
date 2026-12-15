import Image from "next/image"

import { formatPrice } from "@/lib/format-price"

import { getLineTotal } from "../lib/cart-totals"
import type { CartLine } from "../lib/types"
import CartQuantityControl from "./CartQuantityControl"

export interface CartItemCardProps {
  line: CartLine
  canIncrement: boolean
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}

export default function CartItemCard({
  line,
  canIncrement,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemCardProps) {
  const { title, image, quantity } = line

  return (
    <article className="relative flex w-full items-center gap-4 rounded-md border border-border bg-background p-3">
      <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded-sm">
        <Image src={image.url} alt={image.alt} fill sizes="72px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="max-w-50 text-base leading-[1.3] font-medium text-foreground md:leading-[1.6]">{title}</h3>
        <CartQuantityControl
          value={quantity}
          canIncrement={canIncrement}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onRemove={onRemove}
        />
      </div>
      <p className="absolute right-3 bottom-3 text-xl leading-[1.3] font-semibold text-foreground">
        {formatPrice(getLineTotal(line), 1)}
      </p>
    </article>
  )
}

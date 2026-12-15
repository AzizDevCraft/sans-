import { CART_MAX_QUANTITY } from "../lib/quantity-limits"
import type { CartLine } from "../lib/types"
import CartItemCard from "./CartItemCard"

export interface CartItemListProps {
  items: CartLine[]
  onIncrement: (slug: string) => void
  onDecrement: (slug: string) => void
  onRemove: (slug: string) => void
}

// TODO(logic-builder): brancher les callbacks sur le store
export default function CartItemList({
  items,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemListProps) {
  return (
    <ul className="flex w-full flex-col gap-3">
      {items.map((line) => (
        <li key={line.slug}>
          <CartItemCard
            line={line}
            canIncrement={line.quantity < CART_MAX_QUANTITY}
            onIncrement={() => onIncrement(line.slug)}
            onDecrement={() => onDecrement(line.slug)}
            onRemove={() => onRemove(line.slug)}
          />
        </li>
      ))}
    </ul>
  )
}

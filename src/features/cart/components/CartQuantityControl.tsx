import MinusIcon from "@/components/icons/MinusIcon"
import PlusIcon from "@/components/icons/PlusIcon"
import TrashIcon from "@/components/icons/TrashIcon"

import CartRoundButton from "./CartRoundButton"

export interface CartQuantityControlProps {
  value: number
  canIncrement: boolean
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}

export default function CartQuantityControl({
  value,
  canIncrement,
  onIncrement,
  onDecrement,
  onRemove,
}: CartQuantityControlProps) {
  return (
    <div className="flex w-full max-w-29 items-center justify-between">
      {value === 1 ? (
        <CartRoundButton variant="destructive" aria-label="Retirer du panier" onClick={onRemove}>
          <TrashIcon className="size-3" />
        </CartRoundButton>
      ) : (
        <CartRoundButton variant="default" aria-label="Diminuer la quantité" onClick={onDecrement}>
          <MinusIcon className="size-3" />
        </CartRoundButton>
      )}
      <span className="text-xl leading-[1.3] font-medium text-foreground">{value}</span>
      <CartRoundButton
        variant="default"
        aria-label="Augmenter la quantité"
        onClick={onIncrement}
        disabled={!canIncrement}
      >
        <PlusIcon className="size-3.5" />
      </CartRoundButton>
    </div>
  )
}

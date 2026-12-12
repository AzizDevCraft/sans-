import BagShoppingIcon from "@/components/icons/BagShoppingIcon"

export default function EmptyCartIllustration() {
  return (
    <div className="flex size-28 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary-soft-foreground">
      <BagShoppingIcon aria-hidden className="size-16" />
    </div>
  )
}

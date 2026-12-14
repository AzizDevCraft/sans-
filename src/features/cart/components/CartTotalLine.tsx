import { formatPrice } from "@/lib/format-price"

interface CartTotalLineProps {
  total: number
  itemCount: number
}

export default function CartTotalLine({ total, itemCount }: CartTotalLineProps) {
  return (
    <div className="flex w-full items-start justify-between md:max-w-87.5 xl:max-w-none">
      <div className="flex flex-col gap-1">
        <span className="text-base leading-[1.3] font-semibold text-foreground">Total</span>
        <span className="text-xs leading-[1.3] tracking-figma-2 text-muted-foreground">
          {itemCount} {itemCount > 1 ? "articles" : "article"}
        </span>
      </div>
      <span className="text-[28px] leading-[1.3] font-semibold tracking-figma-2 text-primary-foreground">
        {formatPrice(total, 1)}
      </span>
    </div>
  )
}

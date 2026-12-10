import { cn } from "@/lib/utils"

type LegendItemProps = {
  color: string
  label: string
  value: string
}

function LegendItem({ color, label, value }: LegendItemProps) {
  return (
    <li className="flex items-end gap-1">
      <span aria-hidden="true" className={cn("size-4 shrink-0 rounded-[0.25rem]", color)} />
      <span className="text-xs leading-[1.2] font-medium text-muted-foreground">
        {label}
      </span>
      <span className="text-xs leading-[1.3] font-semibold text-foreground">
        {value}
      </span>
    </li>
  )
}

type CompositionLegendProps = {
  items: (LegendItemProps & { key: string })[]
}

export default function CompositionLegend({ items }: CompositionLegendProps) {
  return (
    <ul className="flex w-full max-w-62.5 flex-wrap gap-x-4 gap-y-3 xl:gap-x-8 xl:gap-y-4">
      {items.map(({ key, ...item }) => (
        <LegendItem key={key} {...item} />
      ))}
    </ul>
  )
}

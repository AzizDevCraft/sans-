import type { ProductComposition } from "@/data/product/products"

import { formatDecimal } from "@/lib/format-number"
import { cn } from "@/lib/utils"

import { getCompositionSegments, type CompositionKey } from "../lib/composition"
import CompositionBar from "./CompositionBar"
import CompositionLegend from "./CompositionLegend"

const COLORS: Record<CompositionKey, string> = {
  proteins: "bg-card-foreground",
  carbs: "bg-secondary",
  fat: "bg-card-alt-foreground",
  fiber: "bg-primary",
}

type CompositionCardProps = {
  composition: ProductComposition
  className?: string
}

export default function CompositionCard({
  composition,
  className,
}: CompositionCardProps) {
  const segments = getCompositionSegments(composition)

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-md bg-background-alt px-3.75 py-5 md:px-4 xl:gap-5",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base leading-normal font-semibold text-foreground">
          Composition
        </h3>
        <p className="text-xs leading-normal text-muted-foreground">
          pour 100 g
        </p>
      </div>
      <CompositionBar
        segments={segments.map(({ key, share }) => ({
          key,
          share,
          color: COLORS[key],
        }))}
      />
      <CompositionLegend
        items={segments.map(({ key, label, grams }) => ({
          key,
          label,
          value: `${formatDecimal(grams)} g`,
          color: COLORS[key],
        }))}
      />
    </div>
  )
}

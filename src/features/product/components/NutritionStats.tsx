import type { ProductDetail } from "@/data/product/products"

import { cn } from "@/lib/utils"

type NutritionStatProps = {
  tone: "alt" | "primary"
  value: string
  label: string
}

function NutritionStat({ tone, value, label }: NutritionStatProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col justify-center rounded-md px-5 py-3 md:max-w-40 xl:max-w-50",
        tone === "alt" ? "bg-card-alt" : "bg-card"
      )}
    >
      <p
        className={cn(
          "text-2xl leading-[1.3] font-semibold xl:text-[32px] xl:leading-10",
          tone === "alt" ? "text-foreground" : "text-primary-foreground"
        )}
      >
        {value}
      </p>
      <p className="text-base leading-normal font-medium text-muted-foreground xl:text-xl">
        {label}
      </p>
    </div>
  )
}

type NutritionStatsProps = Pick<ProductDetail, "calories" | "proteins"> & {
  className?: string
}

export default function NutritionStats({
  calories,
  proteins,
  className,
}: NutritionStatsProps) {
  return (
    // gap-7.5 = 30 px : écart réel Figma mobile (cartes de 160 sur 350)
    <div
      className={cn(
        "flex w-full gap-7.5 md:gap-2 xl:gap-4",
        className
      )}
    >
      <NutritionStat
        tone="alt"
        value={`${calories ?? "-"} kcal`}
        label="Calories"
      />
      <NutritionStat tone="primary" value={`${proteins} g`} label="Protéines" />
    </div>
  )
}

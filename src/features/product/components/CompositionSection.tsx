import type { ReactNode } from "react"

import type { ProductComposition } from "@/data/product/products"

import RuleHeading from "@/components/RuleHeading"
import { cn } from "@/lib/utils"

import CompositionCard from "./CompositionCard"
import IngredientsBlock from "./IngredientsBlock"

type CompositionSectionProps = {
  composition: ProductComposition | null
  ingredients: string[]
  children?: ReactNode
}

export default function CompositionSection({
  composition,
  ingredients,
  children,
}: CompositionSectionProps) {
  return (
    <section className="flex w-full flex-col gap-5 px-5 md:px-0 xl:gap-6">
      <RuleHeading title="Ce que il y a dedans" />
      <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-8 xl:flex xl:flex-row xl:items-center xl:justify-between xl:gap-0">
        {composition ? (
          <CompositionCard
            composition={composition}
            className="md:w-full md:max-w-138 md:justify-self-start md:self-center xl:min-w-0 xl:flex-1"
          />
        ) : null}
        {/* Sans carte (ex. shots) : colonne et ingrédients en pleine largeur en desktop */}
        <div
          className={cn(
            "flex min-w-0 flex-col gap-5 md:contents xl:flex xl:flex-1",
            composition && "xl:max-w-114",
          )}
        >
          <IngredientsBlock
            ingredients={ingredients}
            className={cn(
              "md:w-full md:max-w-114 md:self-center xl:self-stretch",
              composition
                ? "md:justify-self-end"
                : "md:col-span-2 md:justify-self-start xl:max-w-none",
            )}
          />
          {children ? <div className="min-w-0 md:col-span-2">{children}</div> : null}
        </div>
      </div>
    </section>
  )
}

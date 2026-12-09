import { cn } from "@/lib/utils"

type IngredientsBlockProps = {
  ingredients: string[]
  className?: string
}

export default function IngredientsBlock({
  ingredients,
  className,
}: IngredientsBlockProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3", className)}>
      <h3 className="text-base leading-normal font-semibold text-foreground">
        Ingrédients
      </h3>
      <p className="text-xs leading-normal tracking-figma-2 text-muted-foreground capitalize">
        {ingredients.join(", ")}
      </p>
    </div>
  )
}

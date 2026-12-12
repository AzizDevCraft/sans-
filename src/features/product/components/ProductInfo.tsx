import type { ProductDetail } from "@/data/product/products"
import type { ReviewSummary } from "@/data/reviews/reviews"

import { formatDecimal } from "@/lib/format-number"
import { cn } from "@/lib/utils"

import { formatPriceUnit } from "../lib/format-price"
import NutritionStats from "./NutritionStats"
import ProductRating from "./ProductRating"
import ProductTitleBlock from "./ProductTitleBlock"

type ProductInfoProps = {
  product: ProductDetail
  rating: ReviewSummary
  className?: string
}

export default function ProductInfo({
  product,
  rating,
  className,
}: ProductInfoProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-8", className)}>
      <ProductTitleBlock
        categoryLabel={product.categoryLabel}
        name={product.name}
        title={product.title}
        variant="page"
      />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:max-w-87.5 xl:max-w-110">
        <p>
          <span className="text-2xl leading-[1.3] font-semibold text-foreground xl:text-[32px] xl:leading-10">
            {formatDecimal(product.price)}
          </span>
          <span className="text-base leading-[1.3] font-medium text-muted-foreground xl:text-xl xl:leading-[1.6]">
            {" "}
            {formatPriceUnit(product.unitCount)}
          </span>
        </p>
        <ProductRating average={rating.average} count={rating.count} />
      </div>
      <NutritionStats calories={product.calories} proteins={product.proteins} />
    </div>
  )
}

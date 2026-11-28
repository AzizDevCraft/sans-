import type { ProductDetail } from "@/data/product/products"

import { cn } from "@/lib/utils"

import { getCategoryLabel } from "../lib/category-labels"
import { getSubtitle } from "../lib/subtitle"
import ProductCategoryChip from "./ProductCategoryChip"

type ProductTitleBlockProps = Pick<
  ProductDetail,
  "categorySlug" | "name" | "title"
> & {
  variant: "page" | "preview"
}

export default function ProductTitleBlock({
  categorySlug,
  name,
  title,
  variant,
}: ProductTitleBlockProps) {
  const categoryLabel = getCategoryLabel(categorySlug)
  const isPage = variant === "page"
  const Heading = isPage ? "h1" : "h2"

  return (
    <div
      className={cn("flex flex-col", isPage ? "gap-1" : "gap-1 md:gap-3 xl:gap-2")}
    >
      {categoryLabel ? <ProductCategoryChip label={categoryLabel} /> : null}
      <Heading
        className={cn(
          "text-foreground",
          isPage
            ? "text-[32px] leading-[1.2] font-semibold xl:text-5xl xl:leading-[1.15]"
            : "text-[28px] leading-tight font-semibold md:text-[32px] md:leading-[1.2] xl:leading-tight xl:font-bold"
        )}
      >
        {name}
      </Heading>
      <p
        className={cn(
          "text-muted-foreground",
          isPage
            ? "text-2xl leading-[1.3] font-normal xl:text-[32px] xl:leading-10"
            : "text-base leading-normal font-normal md:text-xl md:leading-normal md:font-medium xl:text-2xl xl:leading-[1.3]"
        )}
      >
        {getSubtitle(title)}
      </p>
    </div>
  )
}

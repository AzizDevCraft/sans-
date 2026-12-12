import type { Route } from "next"

import { Button } from "@/components/ui/button"
import Panier from "@/components/icons/panier"

import type { ProductPreviewData } from "@/data/product/products"
import type { ReviewSummary } from "@/data/reviews/reviews"
import { formatDecimal } from "@/lib/format-number"

import { formatPrice, formatPriceUnit } from "../lib/format-price"
import FullPageLink from "./FullPageLink"
import NutritionStats from "./NutritionStats"
import ProductPreviewMedia from "./ProductPreviewMedia"
import ProductRating from "./ProductRating"
import ProductTitleBlock from "./ProductTitleBlock"

type ProductPreviewProps = {
  product: ProductPreviewData
  rating: ReviewSummary
}

const COLUMN = "md:w-full md:max-w-82.5 xl:max-w-105"

export default function ProductPreview({
  product,
  rating,
}: ProductPreviewProps) {
  const detailHref = `/boutique/${product.slug}` as Route

  return (
    // gap-x : 12 px (Figma) à 390 px, jusqu'à 20 px sur les grands mobiles
    <div className="grid w-full grid-cols-[auto_1fr] gap-x-[clamp(0.75rem,3vw,1.25rem)] gap-y-6 md:flex md:h-full md:gap-0">
      <ProductPreviewMedia
        image={product.image}
        price={formatPrice(product.price, product.unitCount)}
      />
      <div className="contents md:flex md:min-w-0 md:flex-1 md:flex-col md:items-center md:justify-center md:gap-6 md:px-4">
        <div className={`flex min-w-0 flex-col gap-3 self-center md:gap-6 ${COLUMN}`}>
          <ProductTitleBlock
            categoryLabel={product.categoryLabel}
            name={product.name}
            title={product.title}
            variant="preview"
          />
          <p className="md:hidden">
            <span className="text-2xl/[1.3] font-semibold text-foreground">
              {formatDecimal(product.price)}
            </span>
            <span className="text-base/[1.3] font-medium text-muted-foreground">
              {" "}
              {formatPriceUnit(product.unitCount)}
            </span>
          </p>
          <ProductRating average={rating.average} count={rating.count} />
        </div>

        <div className={`col-span-full flex flex-col gap-3 ${COLUMN}`}>
          <h3 className="text-xl leading-[1.3] font-semibold text-foreground md:leading-normal">
            Valeurs Nutritionnelles
          </h3>
          <NutritionStats calories={product.calories} proteins={product.proteins} />
        </div>

        <div className={`col-span-full flex flex-col gap-3 md:gap-2 ${COLUMN}`}>
          <h3 className="text-xl leading-normal font-semibold text-foreground">
            Ingrédients
          </h3>
          <p className="flex min-h-12 items-center text-base text-muted-foreground">
            {product.ingredients.join(", ")}
          </p>
        </div>

        <div className={`col-span-full flex flex-col gap-3 xl:mt-2 ${COLUMN}`}>
          <FullPageLink href={detailHref} variant="primary" size="brand" fullWidth>
            Voir la fiche complète
          </FullPageLink>
          {/* TODO(cart): brancher l'ajout au panier */}
          <Button variant="secondary" size="brand" fullWidth>
            <Panier aria-hidden="true" />
            Ajouter au panier
          </Button>
        </div>
      </div>
    </div>
  )
}

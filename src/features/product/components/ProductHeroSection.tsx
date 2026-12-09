import type { ProductDetail } from "@/data/product/products"
import type { ReviewSummary } from "@/data/reviews/reviews"

import ProductDescription from "./ProductDescription"
import ProductGallery from "./ProductGallery"
import ProductInfo from "./ProductInfo"

type ProductHeroSectionProps = {
  product: ProductDetail
  rating: ReviewSummary
}

export default function ProductHeroSection({
  product,
  rating,
}: ProductHeroSectionProps) {
  return (
    <section className="mx-auto grid w-full max-w-282 grid-cols-1 gap-y-0 md:grid-cols-2 md:gap-x-5 md:gap-y-8 xl:grid-cols-[minmax(0,552px)_minmax(0,456px)] xl:grid-rows-[1fr_auto_auto_1fr] xl:justify-between xl:gap-y-0">
      <ProductGallery
        images={product.images}
        title={product.name}
        className="xl:col-start-1 xl:row-span-4 xl:row-start-1"
      />
      <ProductInfo
        product={product}
        rating={rating}
        className="relative -mt-5 rounded-t-lg bg-background px-5 pt-9 md:mt-0 md:self-center md:rounded-none md:bg-transparent md:px-0 md:pt-0 xl:col-start-2 xl:row-start-2"
      />
      {product.description !== null ? (
        <ProductDescription
          description={product.description}
          className="mt-8 px-5 md:col-span-2 md:mt-0 md:px-0 xl:col-span-1 xl:col-start-2 xl:row-start-3 xl:mt-8"
        />
      ) : null}
    </section>
  )
}

import Image from "next/image"

import type { ProductPreviewData } from "@/data/product/products"

type ProductPreviewMediaProps = {
  image: ProductPreviewData["image"]
  price: string
}

export default function ProductPreviewMedia({
  image,
  price,
}: ProductPreviewMediaProps) {
  return (
    <div className="relative aspect-124/170 w-[clamp(7.75rem,31vw,10rem)] shrink-0 overflow-hidden rounded-sm md:aspect-auto md:h-auto md:w-75 md:rounded-none xl:w-95">
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes="(min-width: 1280px) 380px, (min-width: 744px) 300px, 160px"
        className="object-cover"
      />
      <p className="absolute top-7 left-6 hidden rounded-full bg-success-light px-5 py-1 text-xl xl:text-2xl xl:leading-8 font-semibold text-primary-foreground shadow-base md:block">
        {price}
      </p>
    </div>
  )
}

import Image from "next/image"

import type { ProductDetail } from "@/data/product/products"
import { cn } from "@/lib/utils"

import GalleryActions from "./GalleryActions"
import GalleryCarousel from "./GalleryCarousel"

type ProductGalleryProps = {
  images: ProductDetail["images"]
  title: string
  className?: string
}

export default function ProductGallery({
  images,
  title,
  className,
}: ProductGalleryProps) {
  return (
    <div
      className={cn(
        "relative h-105 w-full overflow-hidden md:h-95 md:rounded-2xl xl:aspect-23/25 xl:h-[clamp(30rem,calc(100svh-15rem),37.5rem)] xl:w-auto",
        className
      )}
    >
      {/* Mobile/tablet : swipe ; desktop : défilement automatique ; points cliquables partout */}
      <GalleryCarousel count={images.length} overlay={<GalleryActions title={title} />}>
        {images.map((image, index) => (
          <div
            key={image.url}
            role="group"
            aria-roledescription="diapositive"
            aria-label={`Image ${index + 1} sur ${images.length}`}
            className="relative h-full w-full shrink-0 snap-start"
          >
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1280px) 552px, (min-width: 744px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </GalleryCarousel>
    </div>
  )
}

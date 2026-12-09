"use client"

import type { ReactNode } from "react"

import { useGalleryCarousel } from "../hooks/use-gallery-carousel"
import PaginationDots from "./PaginationDots"

type GalleryCarouselProps = {
  count: number
  /** Rangée d'actions superposée à la piste. */
  overlay: ReactNode
  /** Slides de la piste. */
  children: ReactNode
}

export default function GalleryCarousel({
  count,
  overlay,
  children,
}: GalleryCarouselProps) {
  const { trackRef, activeIndex, goTo, handleScroll, pauseHandlers } = useGalleryCarousel(count)

  return (
    <div className="absolute inset-0" {...pauseHandlers}>
      <div
        ref={trackRef}
        role="region"
        aria-label="Images du produit"
        aria-roledescription="carrousel"
        onScroll={handleScroll}
        className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-5 pt-6 pb-8 md:p-5 xl:p-8">
        {overlay}
        {count > 1 ? (
          <PaginationDots
            count={count}
            activeIndex={activeIndex}
            onSelect={goTo}
            className="pointer-events-auto"
          />
        ) : null}
      </div>
    </div>
  )
}

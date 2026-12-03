"use client"

import { useEffect, useRef, useState, type FocusEvent, type UIEvent } from "react"

import { useMediaQuery } from "@/hooks/use-media-query"

const AUTOPLAY_INTERVAL_MS = 5000
// Défilement automatique : desktop (`xl`) uniquement, jamais avec « réduire les animations ».
const AUTOPLAY_QUERY = "(min-width: 80rem) and (prefers-reduced-motion: no-preference)"
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)"

function scrollToSlide(track: HTMLElement, index: number) {
  track.scrollTo({
    left: index * track.clientWidth,
    behavior: window.matchMedia(REDUCED_MOTION).matches ? "instant" : "smooth",
  })
}

/** Piste scroll-snap : slide active, navigation par index, défilement automatique en pause au survol/focus. */
export function useGalleryCarousel(count: number) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const canAutoplay = useMediaQuery(AUTOPLAY_QUERY) && count > 1
  const isPlaying = canAutoplay && !isHovered && !isFocused

  // Relancé à chaque changement de slide : après un clic sur un point, on repart de cette image.
  useEffect(() => {
    if (!isPlaying) return
    const timer = setTimeout(() => {
      const track = trackRef.current
      if (track) scrollToSlide(track, (activeIndex + 1) % count)
    }, AUTOPLAY_INTERVAL_MS)
    return () => clearTimeout(timer)
  }, [isPlaying, activeIndex, count])

  function goTo(index: number) {
    const track = trackRef.current
    if (track) scrollToSlide(track, index)
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const { scrollLeft, clientWidth } = event.currentTarget
    if (clientWidth === 0) return
    setActiveIndex(Math.min(count - 1, Math.round(scrollLeft / clientWidth)))
  }

  return {
    trackRef,
    activeIndex,
    goTo,
    handleScroll,
    pauseHandlers: {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      // Focus clavier seulement : un clic sur un point garde le focus mais ne doit pas figer la galerie.
      onFocus: (event: FocusEvent<HTMLElement>) =>
        setIsFocused(event.target.matches(":focus-visible")),
      onBlur: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false)
      },
    },
  }
}

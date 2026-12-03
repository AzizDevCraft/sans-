"use client"

import { useLayoutEffect, useRef } from "react"
import type { Route } from "next"
import { useRouter } from "next/navigation"

// Navigation API : absente des types DOM de TypeScript 5.9.
type NavigateEventLike = Event & {
  navigationType: "push" | "replace" | "reload" | "traverse"
  canIntercept: boolean
  intercept: (options: { scroll: "manual"; handler: () => Promise<void> }) => void
  scroll: () => void
}

type NavigationLike = EventTarget & { canGoBack?: unknown }

// Filet de sécurité si la page quittée n'est jamais masquée ni démontée.
const RESTORE_TIMEOUT_MS = 3000

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)"

function getNavigation(): NavigationLike | undefined {
  return (window as Window & { navigation?: NavigationLike }).navigation
}

function hasSiteHistory(): boolean {
  const canGoBack = getNavigation()?.canGoBack
  if (typeof canGoBack === "boolean") return canGoBack
  // Navigateurs sans Navigation API.
  if (window.history.length <= 1) return false
  if (!document.referrer) return true
  return new URL(document.referrer).origin === window.location.origin
}

/**
 * Retour arrière : la page précédente s'affiche en haut, puis défile jusqu'à sa position.
 * Le navigateur restaure le scroll dès le popstate, alors que Next affiche la page précédente
 * plus tard (transition, parfois un fetch) : sans ça, c'est la page quittée qui défilerait.
 */
export function useHistoryBack(fallbackHref: Route) {
  const router = useRouter()
  const releaseRef = useRef<(() => void) | null>(null)
  const pendingRef = useRef(false)

  // Masquée (Activity) ou démontée au commit de la page précédente.
  useLayoutEffect(() => () => releaseRef.current?.(), [])

  function deferScrollRestoration() {
    getNavigation()?.addEventListener(
      "navigate",
      (event) => {
        const navigateEvent = event as NavigateEventLike
        if (navigateEvent.navigationType !== "traverse" || !navigateEvent.canIntercept) return

        navigateEvent.intercept({
          scroll: "manual",
          handler: () =>
            new Promise<void>((resolve) => {
              const timer = setTimeout(release, RESTORE_TIMEOUT_MS)

              function release() {
                clearTimeout(timer)
                releaseRef.current = null
                // Après le commit, avant le paint : la page précédente est en place.
                requestAnimationFrame(() => {
                  try {
                    navigateEvent.scroll()
                  } catch {
                    // Navigation annulée entre-temps : rien à restaurer.
                    resolve()
                    return
                  }
                  // Position restaurée lue, puis page affichée en haut et défilement visible.
                  const top = window.scrollY
                  window.scrollTo({ top: 0, behavior: "instant" })
                  resolve()
                  if (top > 0) {
                    window.scrollTo({
                      top,
                      behavior: window.matchMedia(REDUCED_MOTION).matches ? "instant" : "smooth",
                    })
                  }
                })
              }

              releaseRef.current = release
            }),
        })
      },
      { once: true }
    )
  }

  return function goBack() {
    // Un seul retour à la fois : un double appui reculerait de deux pages.
    if (pendingRef.current) return
    pendingRef.current = true
    // Page toujours affichée après le délai (navigation annulée) : le bouton redevient actif.
    setTimeout(() => {
      pendingRef.current = false
    }, RESTORE_TIMEOUT_MS)

    if (!hasSiteHistory()) {
      router.push(fallbackHref)
      return
    }
    deferScrollRestoration()
    router.back()
  }
}

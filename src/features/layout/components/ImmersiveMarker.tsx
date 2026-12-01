"use client"

import type { RefCallback } from "react"

// Activity (Cache Components) garde les pages quittées dans le DOM : l'attribut est
// retiré tant que la page est masquée, sinon `has-data-immersive` continuerait de matcher.
const toggleImmersive: RefCallback<HTMLSpanElement> = (node) => {
  if (!node) return
  node.dataset.immersive = ""
  return () => {
    delete node.dataset.immersive
  }
}

/** Masque la NavBar en mobile (voir SiteChrome) tant que la page qui le rend est visible. */
export function ImmersiveMarker() {
  return <span hidden data-immersive="" ref={toggleImmersive} />
}

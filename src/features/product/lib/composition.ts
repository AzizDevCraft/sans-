import type { ProductComposition } from "@/data/product/products"

export type CompositionKey = keyof ProductComposition

export type CompositionSegment = {
  key: CompositionKey
  label: string
  grams: number
  share: number
}

const ORDER: { key: CompositionKey; label: string }[] = [
  { key: "proteins", label: "Protéines" },
  { key: "carbs", label: "Glucides" },
  { key: "fat", label: "Lipides" },
  { key: "fiber", label: "Fibres" },
]

/** Segments ordonnés ; `share` = grammes / somme des quatre valeurs (0 si la somme est nulle). */
export function getCompositionSegments(
  composition: ProductComposition
): CompositionSegment[] {
  const total = ORDER.reduce((sum, { key }) => sum + composition[key], 0)

  return ORDER.map(({ key, label }) => ({
    key,
    label,
    grams: composition[key],
    share: total > 0 ? composition[key] / total : 0,
  }))
}

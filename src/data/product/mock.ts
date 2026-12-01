import "server-only"

import type { ProductComposition } from "./products"

/** Seul produit concerné par les mocks (composition, avis) ; les autres lisent uniquement la base. */
export const MOCK_PRODUCT_SLUG = "power-pops"

/**
 * TEMPORAIRE — démo limitée au produit `MOCK_PRODUCT_SLUG` : repli tant que sa composition n'est pas seedée.
 * TODO(server-builder): à supprimer après le seed.
 */
export const PRODUCT_COMPOSITION_MOCK = {
  proteins: 12,
  carbs: 14,
  fat: 7,
  fiber: 4,
} satisfies ProductComposition

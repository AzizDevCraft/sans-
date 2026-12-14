import type { Route } from "next"
import type { ComponentType } from "react"

import Bouteille from "@/components/icons/bouteille"
import Flash from "@/components/icons/flash"
import Salad from "@/components/icons/salad"
import type { IconProps } from "@/config/types"
import type { CartCategory } from "@/data/cart/categories"

import type { CartCategorySuggestion } from "./types"

// Libellés propres au panier (priment sur `Category.label`)
const CART_CATEGORY_LABELS: Partial<Record<string, string>> = {
  shots: "Ginger Shots",
}

export function toCartCategorySuggestions(
  categories: CartCategory[]
): CartCategorySuggestion[] {
  return categories.map(({ slug, label }) => ({
    slug,
    label: CART_CATEGORY_LABELS[slug] ?? label,
  }))
}

const CATEGORY_ICONS: Partial<Record<string, ComponentType<IconProps>>> = {
  snacks: Flash,
  meals: Salad,
  shots: Bouteille,
}

export function getCategoryIcon(slug: string) {
  return CATEGORY_ICONS[slug]
}

// `as Route` : href dynamique, non vérifiable par typedRoutes
export function getCategoryHref(slug: string) {
  return `/boutique?category=${encodeURIComponent(slug)}` as Route
}

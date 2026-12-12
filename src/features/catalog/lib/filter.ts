import type { ShopCategory } from "@/data/catalog/shop"

/** Sentinel `activeSlug` pour la pill "Tous" (liste fusionnée, pas une vraie catégorie). */
export const ALL_FILTER_SLUG = "all"

/** Route du catalogue : seule URL dont le paramètre `category` pilote le filtre. */
export const CATALOG_PATH = "/boutique"

export interface FilterCategoryOption extends Pick<ShopCategory, "slug" | "label"> {
  count: number
}

export function toFilterOptions(categories: ShopCategory[]): FilterCategoryOption[] {
  return categories.map((category) => ({
    slug: category.slug,
    label: category.label,
    count: category.products.length,
  }))
}

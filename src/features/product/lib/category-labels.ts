const CATEGORY_LABELS: Partial<Record<string, string>> = {
  snacks: "Snacks sucrés",
  meals: "Repas complet",
  shots: "Shot énergisant",
}

export function getCategoryLabel(categorySlug: string): string | undefined {
  return CATEGORY_LABELS[categorySlug]
}

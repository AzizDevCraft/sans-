import { getCategoryHref, getCategoryIcon } from "../lib/category-suggestion"
import type { CartCategorySuggestion } from "../lib/types"
import CategoryPill from "./CategoryPill"

interface CategorySuggestionsProps {
  categories: CartCategorySuggestion[]
}

// mobile : le <li> transmet la largeur au lien (flex) ; md+ : pleine largeur de la colonne
const PILL_ITEM = "flex max-w-full md:w-full"
// ligne 2 : les pastilles se partagent l'espace libre (base = contenu, rétrécit sous ~388px)
const ROW_PILL_ITEM = `${PILL_ITEM} min-w-0 grow md:grow-0`
// ligne 1 : au moins une demi-ligne de la ligne 2, soit (100% - gap-x-3) / 2
const FIRST_PILL_ITEM = `${PILL_ITEM} min-w-[calc((100%-0.75rem)/2)] md:min-w-0`

function renderPill(
  { slug, label }: CartCategorySuggestion,
  className: string
) {
  const Icon = getCategoryIcon(slug)
  return (
    <li key={slug} className={className}>
      <CategoryPill
        label={label}
        href={getCategoryHref(slug)}
        icon={Icon ? <Icon aria-hidden className="size-7 shrink-0" /> : null}
      />
    </li>
  )
}

export default function CategorySuggestions({
  categories,
}: CategorySuggestionsProps) {
  const [first, ...rest] = categories

  return (
    <div className="flex w-full shrink-0 flex-col gap-6 md:max-w-87.5 md:gap-9">
      <div className="flex w-full items-center gap-3">
        <span aria-hidden className="h-px min-w-0 flex-1 bg-secondary-soft-foreground" />
        <p className="text-center text-xl leading-[1.3] font-medium text-secondary-soft-foreground uppercase">
          Ou une envie précise
        </p>
        <span aria-hidden className="h-px min-w-0 flex-1 bg-secondary-soft-foreground" />
      </div>
      {/* mobile : 1re pastille seule centrée, les autres sur une ligne qui remplit la colonne ; md+ : toutes empilées */}
      <ul className="flex flex-col items-center gap-y-5 md:items-stretch md:gap-y-6">
        {first ? renderPill(first, FIRST_PILL_ITEM) : null}
        {rest.length > 0 ? (
          <li className="w-full min-w-0">
            <ul className="flex w-full flex-nowrap justify-center gap-x-3 md:flex-col md:gap-y-6">
              {rest.map((category) => renderPill(category, ROW_PILL_ITEM))}
            </ul>
          </li>
        ) : null}
      </ul>
    </div>
  )
}

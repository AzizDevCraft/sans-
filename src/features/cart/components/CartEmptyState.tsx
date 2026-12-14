import QuizIcon from "@/components/icons/quiz"

import type { CartCategorySuggestion } from "../lib/types"
import CartActionButton from "./CartActionButton"
import CategorySuggestions from "./CategorySuggestions"
import EmptyCartIllustration from "./EmptyCartIllustration"

interface CartEmptyStateProps {
  categories: CartCategorySuggestion[]
}

// Espaceur vertical compressible : valeur Figma en nominal, rétrécit (jusqu'à 0) quand la hauteur manque
function Spacer({ className }: { className: string }) {
  return <div aria-hidden className={`min-h-0 shrink ${className}`} />
}

export default function CartEmptyState({ categories }: CartEmptyStateProps) {
  return (
    <div className="flex min-h-0 w-full flex-1 flex-col items-center">
      {/* padding-haut colonne (48 / 84 / 64) + padding interne 52 */}
      <Spacer className="basis-25 md:basis-34 xl:basis-29" />
      <EmptyCartIllustration />
      <Spacer className="basis-21" />
      <div className="flex w-full max-w-80 shrink-0 flex-col items-center gap-3 text-center">
        <h3 className="text-[28px] leading-[1.25] font-medium text-foreground">
          Votre panier est vide
        </h3>
        <p className="text-xl leading-[1.3] text-muted-foreground">
          Pas sûr de quoi prendre ? Laissez-vous guider
        </p>
      </div>
      <Spacer className="basis-11 md:basis-16" />
      <CartActionButton
        variant="primary"
        href="/quiz"
        icon={<QuizIcon aria-hidden />}
        label="trouvez mon match"
        className="shrink-0 md:max-w-87.5"
      />
      <Spacer className="basis-11 md:basis-16" />
      <CategorySuggestions categories={categories} />
      <Spacer className="basis-13" />
    </div>
  )
}

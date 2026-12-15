"use client"

import { cn } from "@/lib/utils"
import { Sheet, SheetContent } from "@/components/ui/sheet"

import type {
  BestSellerProduct,
  CartCategorySuggestion,
  CartLine,
} from "../lib/types"
import BestSellerSuggestion from "./BestSellerSuggestion"
import CartEmptyState from "./CartEmptyState"
import CartHeader from "./CartHeader"
import CartItemList from "./CartItemList"
import CartSummary from "./CartSummary"

export interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lines: CartLine[]
  /** Premier best-seller absent du panier, `null` s'ils y sont tous. */
  bestSeller: BestSellerProduct | null
  categories: CartCategorySuggestion[]
  /** Somme des totaux de ligne. */
  total: number
  /** Somme des quantités. */
  itemCount: number
  onIncrement: (slug: string) => void
  onDecrement: (slug: string) => void
  onRemove: (slug: string) => void
  onAddBestSeller: (product: BestSellerProduct) => void
}

// Surcharges des variantes `data-[side=right]:*` du Sheet (mêmes modificateurs pour que tailwind-merge les écrase).
const DRAWER_CLASSES =
  "gap-0 bg-background p-0 shadow-none data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-none data-[side=right]:md:max-w-100 data-[side=right]:xl:max-w-120"

// Marges latérales de la colonne : 20 / 20 / 30
const COLUMN_PADDING = "px-5 xl:px-7.5"

// TODO(logic-builder): brancher open / lines / callbacks sur le store panier ; total, itemCount et bestSeller via ../lib/cart-totals
export default function CartDrawer({
  open,
  onOpenChange,
  lines,
  bestSeller,
  categories,
  total,
  itemCount,
  onIncrement,
  onDecrement,
  onRemove,
  onAddBestSeller,
}: CartDrawerProps) {
  const isEmpty = lines.length === 0

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" showCloseButton={false} className={DRAWER_CLASSES}>
        {/* mobile : en-tête dans la colonne (marges 20, padding-haut 16) ; tablet/desktop : barre pleine largeur */}
        <div className="relative z-10 shrink-0 px-5 pt-4 md:p-0">
          <CartHeader />
        </div>

        {/* vide : la colonne remplit la hauteur (espacements compressibles), le scroll n'est qu'un filet de sécurité */}
        <div className={cn("min-h-0 flex-1 overflow-y-auto", isEmpty && "flex flex-col")}>
          <div
            className={cn(
              COLUMN_PADDING,
              isEmpty ? "flex min-h-0 flex-1 flex-col" : "pt-8 md:pt-21 xl:pt-12"
            )}
          >
            {isEmpty ? (
              <CartEmptyState categories={categories} />
            ) : (
              <div className="flex w-full flex-col gap-9">
                <CartItemList
                  items={lines}
                  onIncrement={onIncrement}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
                {bestSeller ? (
                  <BestSellerSuggestion product={bestSeller} onAdd={onAddBestSeller} />
                ) : null}
              </div>
            )}
          </div>
        </div>

        {isEmpty ? null : (
          <div className="shrink-0">
            <CartSummary total={total} itemCount={itemCount} />
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

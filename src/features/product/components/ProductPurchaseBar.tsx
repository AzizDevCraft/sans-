"use client"

import { useState } from "react"

import Panier from "@/components/icons/panier"
import { Button } from "@/components/ui/button"
import type { ProductDetail } from "@/data/product/products"
import { formatDecimal } from "@/lib/format-number"

import QuantityStepper from "./QuantityStepper"

const MIN_QUANTITY = 1

interface ProductPurchaseBarProps {
  unitPrice: ProductDetail["price"]
}

export default function ProductPurchaseBar({ unitPrice }: ProductPurchaseBarProps) {
  const [quantity, setQuantity] = useState(MIN_QUANTITY)
  const total = unitPrice * quantity

  return (
    <section
      aria-label="Achat"
      className="sticky bottom-0 z-10 flex w-full items-center justify-center gap-5 border-t border-border bg-background p-4 shadow-bar md:justify-end md:gap-6 md:px-8 md:py-5"
    >
      <QuantityStepper value={quantity} min={MIN_QUANTITY} onChange={setQuantity} />
      {/* TODO(cart): ajout au panier, pas de panier pour l'instant */}
      <Button
        variant="primary"
        size="brand"
        className="min-w-0 flex-1 md:max-w-90 xl:h-13"
      >
        <Panier aria-hidden="true" />
        Ajouter · {formatDecimal(total)} DT
      </Button>
    </section>
  )
}

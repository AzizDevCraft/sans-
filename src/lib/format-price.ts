import { formatDecimal } from "@/lib/format-number"

// "DT" si unitCount === 1, sinon "DT/3P"
export function formatPriceUnit(unitCount: number) {
  return unitCount === 1 ? "DT" : `DT/${unitCount}P`
}

// "6 DT" si unitCount === 1, sinon "6 DT/3P"
export function formatPrice(price: number, unitCount: number) {
  return `${formatDecimal(price)} ${formatPriceUnit(unitCount)}`
}

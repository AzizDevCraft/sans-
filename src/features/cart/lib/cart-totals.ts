import type { CartLine } from "./types"

export function getLineTotal(line: CartLine): number {
  return line.price * line.quantity
}

// TODO(logic-builder): remplacer par le type de @/data/cart
export interface ImageRef {
  url: string
  alt: string
  width: number
  height: number
}

export interface CartProductSnapshot {
  slug: string
  name: string
  title: string
  price: number
  unitCount: number
  image: ImageRef
}

export type BestSellerProduct = CartProductSnapshot

export interface CartLine extends CartProductSnapshot {
  quantity: number
}

export interface CartCategorySuggestion {
  slug: string
  label: string
}

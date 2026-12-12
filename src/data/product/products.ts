import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import prisma from "@/data/prisma"
import { MEDIA_IMAGE_SELECT, toHomeImage } from "@/data/media"
import type { Prisma } from "@/generated/prisma/client"

const IMAGE_ORDER = [
  { position: "asc" },
  { createdAt: "asc" },
  { id: "asc" },
] satisfies Prisma.MediaOrderByWithRelationInput[]

const INGREDIENT_ORDER = [
  { position: "asc" },
  { ingredient: { name: "asc" } },
] satisfies Prisma.ProductIngredientsOrderByWithRelationInput[]

const PRODUCT_DETAIL_SELECT = {
  slug: true,
  name: true,
  title: true,
  priceInCount: true,
  unitCount: true,
  calories: true,
  proteins: true,
  description: true,
  proteinsPer100g: true,
  carbsPer100g: true,
  fatPer100g: true,
  fiberPer100g: true,
  categorie: { select: { slug: true, label: true } },
  images: { orderBy: IMAGE_ORDER, select: MEDIA_IMAGE_SELECT },
  ingredient: {
    orderBy: INGREDIENT_ORDER,
    select: { ingredient: { select: { name: true } } },
  },
  benefit: {
    orderBy: { benef: { benef: "asc" } },
    select: { benef: { select: { benef: true } } },
  },
} satisfies Prisma.ProductSelect

const PRODUCT_PREVIEW_SELECT = {
  slug: true,
  name: true,
  title: true,
  priceInCount: true,
  unitCount: true,
  calories: true,
  proteins: true,
  categorie: { select: { slug: true, label: true } },
  images: { orderBy: IMAGE_ORDER, take: 1, select: MEDIA_IMAGE_SELECT },
  ingredient: {
    orderBy: INGREDIENT_ORDER,
    select: { ingredient: { select: { name: true } } },
  },
} satisfies Prisma.ProductSelect

const SUGGESTED_PRODUCT_SELECT = {
  slug: true,
  title: true,
  priceInCount: true,
  unitCount: true,
  images: { orderBy: IMAGE_ORDER, take: 1, select: MEDIA_IMAGE_SELECT },
} satisfies Prisma.ProductSelect

type ProductDetailRow = Prisma.ProductGetPayload<{ select: typeof PRODUCT_DETAIL_SELECT }>
type ProductPreviewRow = Prisma.ProductGetPayload<{ select: typeof PRODUCT_PREVIEW_SELECT }>
type SuggestedProductRow = Prisma.ProductGetPayload<{
  select: typeof SUGGESTED_PRODUCT_SELECT
}>

/** Image servie depuis `Media`, dimensions avec repli. */
export type ImageRef = ReturnType<typeof toHomeImage>

/** Valeurs nutritionnelles pour 100 g, en grammes. */
export type ProductComposition = {
  proteins: number
  carbs: number
  fat: number
  fiber: number
}

export type ProductDetail = Pick<
  ProductDetailRow,
  "slug" | "name" | "title" | "unitCount" | "calories" | "proteins" | "description"
> & {
  /** `categorie.slug`. */
  categorySlug: string
  /** `categorie.label`. */
  categoryLabel: string
  /** `priceInCount` converti en nombre. */
  price: number
  images: ImageRef[]
  /** `null` si l'une des quatre valeurs manque. */
  composition: ProductComposition | null
  ingredients: string[]
  benefits: string[]
}

export type ProductPreviewData = Pick<
  ProductPreviewRow,
  "slug" | "name" | "title" | "unitCount" | "calories" | "proteins"
> & {
  categorySlug: string
  categoryLabel: string
  price: number
  ingredients: string[]
  image: ImageRef
}

export type SuggestedProduct = Pick<SuggestedProductRow, "slug" | "title" | "unitCount"> & {
  price: number
  image: ImageRef
}

function toComposition(row: ProductDetailRow): ProductComposition | null {
  const { proteinsPer100g, carbsPer100g, fatPer100g, fiberPer100g } = row
  if (
    proteinsPer100g === null ||
    carbsPer100g === null ||
    fatPer100g === null ||
    fiberPer100g === null
  ) {
    return null
  }
  return {
    proteins: proteinsPer100g.toNumber(),
    carbs: carbsPer100g.toNumber(),
    fat: fatPer100g.toNumber(),
    fiber: fiberPer100g.toNumber(),
  }
}

function toProductDetail(row: ProductDetailRow): ProductDetail {
  if (row.images.length === 0) {
    throw new Error(`Produit "${row.slug}" n'a aucune image associée.`)
  }

  return {
    slug: row.slug,
    name: row.name,
    title: row.title,
    unitCount: row.unitCount,
    calories: row.calories,
    proteins: row.proteins,
    description: row.description,
    categorySlug: row.categorie.slug,
    categoryLabel: row.categorie.label,
    price: row.priceInCount.toNumber(),
    images: row.images.map(toHomeImage),
    composition: toComposition(row),
    ingredients: row.ingredient.map((link) => link.ingredient.name),
    benefits: row.benefit.map((link) => link.benef.benef),
  }
}

function toProductPreview(row: ProductPreviewRow): ProductPreviewData {
  const [cover] = row.images

  if (!cover) {
    throw new Error(`Produit "${row.slug}" n'a aucune image associée.`)
  }

  return {
    slug: row.slug,
    name: row.name,
    title: row.title,
    unitCount: row.unitCount,
    calories: row.calories,
    proteins: row.proteins,
    categorySlug: row.categorie.slug,
    categoryLabel: row.categorie.label,
    price: row.priceInCount.toNumber(),
    ingredients: row.ingredient.map((link) => link.ingredient.name),
    image: toHomeImage(cover),
  }
}

function toSuggestedProduct(row: SuggestedProductRow): SuggestedProduct {
  const [cover] = row.images

  if (!cover) {
    throw new Error(`Produit "${row.slug}" n'a aucune image associée.`)
  }

  return {
    slug: row.slug,
    title: row.title,
    unitCount: row.unitCount,
    price: row.priceInCount.toNumber(),
    image: toHomeImage(cover),
  }
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  "use cache"
  cacheTag("products", `products:${slug}`, "categories")

  const row = await prisma.product.findUnique({
    where: { slug },
    select: PRODUCT_DETAIL_SELECT,
  })

  // Slug inconnu : entrée vide courte, pour ne pas garder 30 j une URL inventée.
  if (!row) {
    cacheLife("minutes")
    return null
  }

  cacheLife("max")
  return toProductDetail(row)
}

export async function getProductPreview(slug: string): Promise<ProductPreviewData | null> {
  "use cache"
  cacheTag("products", `products:${slug}`, "categories")

  const row = await prisma.product.findUnique({
    where: { slug },
    select: PRODUCT_PREVIEW_SELECT,
  })

  // Slug inconnu : entrée vide courte, pour ne pas garder 30 j une URL inventée.
  if (!row) {
    cacheLife("minutes")
    return null
  }

  cacheLife("max")
  return toProductPreview(row)
}

export async function getSuggestedProducts({
  productSlug,
  categorySlug,
  limit,
}: {
  productSlug: string
  categorySlug: string
  limit: number
}): Promise<SuggestedProduct[]> {
  "use cache"
  cacheLife("max")
  cacheTag("products")

  const rows = await prisma.product.findMany({
    where: { categorie: { slug: categorySlug }, slug: { not: productSlug } },
    orderBy: [{ createdAt: "asc" }, { slug: "asc" }],
    take: limit,
    select: SUGGESTED_PRODUCT_SELECT,
  })

  return rows.map(toSuggestedProduct)
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache"
  cacheLife("max")
  cacheTag("products")

  const rows = await prisma.product.findMany({
    orderBy: { slug: "asc" },
    select: { slug: true },
  })

  return rows.map((row) => row.slug)
}

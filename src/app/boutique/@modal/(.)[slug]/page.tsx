import { notFound } from "next/navigation"

import { MOCK_PRODUCT_SLUG } from "@/data/product/mock"
import { getProductPreview, getProductSlugs } from "@/data/product/products"
import { PRODUCT_REVIEWS_MOCK } from "@/data/reviews/mock"
import { getReviewSummary } from "@/data/reviews/reviews"
import ProductPreview from "@/features/product/components/ProductPreview"
import ProductPreviewOverlay from "@/features/product/components/ProductPreviewOverlay"

export async function generateStaticParams() {
  const slugs = await getProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function ProductPreviewPage({
  params,
}: PageProps<"/boutique/[slug]">) {
  const { slug } = await params
  const product = await getProductPreview(slug)
  if (!product) notFound()

  const loadedSummary = await getReviewSummary(slug)

  // TODO(server-builder): retirer les mocks après le seed
  const summary =
    product.slug === MOCK_PRODUCT_SLUG && loadedSummary.count === 0 ? PRODUCT_REVIEWS_MOCK.summary : loadedSummary

  return (
    <ProductPreviewOverlay title={product.name}>
      <ProductPreview product={product} rating={summary} />
    </ProductPreviewOverlay>
  )
}

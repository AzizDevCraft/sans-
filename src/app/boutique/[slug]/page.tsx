import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getProductBySlug, getProductSlugs, getSuggestedProducts } from "@/data/product/products"
import { MOCK_PRODUCT_SLUG, PRODUCT_COMPOSITION_MOCK } from "@/data/product/mock"
import { getProductReviews } from "@/data/reviews/reviews"
import { PRODUCT_REVIEWS_MOCK } from "@/data/reviews/mock"
import BenefitsSection from "@/features/product/components/BenefitsSection"
import CompositionSection from "@/features/product/components/CompositionSection"
import ProductHeroSection from "@/features/product/components/ProductHeroSection"
import ProductPurchaseBar from "@/features/product/components/ProductPurchaseBar"
import SuggestedProductsSection from "@/features/product/components/SuggestedProductsSection"
import FeedbackSection from "@/features/reviews/components/FeedbackSection"
import { ImmersiveMarker } from "@/features/layout/components/ImmersiveMarker"

const SUGGESTIONS_LIMIT = 3

export async function generateStaticParams() {
  const slugs = await getProductSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/boutique/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  return {
    title: product.name,
    description: product.description,
  }
}

export default async function ProductPage({ params }: PageProps<"/boutique/[slug]">) {
  const { slug } = await params
  const found = await getProductBySlug(slug)
  if (!found) notFound()

  const [suggestions, loadedReviews] = await Promise.all([
    getSuggestedProducts({
      productSlug: found.slug,
      categorySlug: found.categorySlug,
      limit: SUGGESTIONS_LIMIT,
    }),
    getProductReviews(found.slug),
  ])

  const isMockProduct = found.slug === MOCK_PRODUCT_SLUG
  const product = {
    ...found,
    // TODO(server-builder): retirer les mocks après le seed
    composition: found.composition ?? (isMockProduct ? PRODUCT_COMPOSITION_MOCK : null),
  }
  // TODO(server-builder): retirer les mocks après le seed
  const reviews =
    isMockProduct && loadedReviews.summary.count === 0 ? PRODUCT_REVIEWS_MOCK : loadedReviews

  return (
    <main className="flex w-full flex-1 flex-col">
      <ImmersiveMarker />
      <div className="w-full flex-1 pb-5 md:px-8 md:py-8 xl:px-19 xl:pt-13 xl:pb-21">
        <div className="mx-auto flex w-full max-w-282 flex-col">
          <ProductHeroSection product={product} rating={reviews.summary} />

          <div className="mt-5 md:mt-8 xl:mt-13">
            <CompositionSection
              composition={product.composition}
              ingredients={product.ingredients}
            >
              {product.benefits.length > 0 ? (
                <BenefitsSection benefits={product.benefits} />
              ) : null}
            </CompositionSection>
          </div>

          <div className="mt-5 md:mt-8 xl:mt-13">
            <FeedbackSection productSlug={product.slug} reviews={reviews} />
          </div>

          <div className="mt-5 md:mt-6">
            <SuggestedProductsSection products={suggestions} />
          </div>
        </div>
      </div>

      <ProductPurchaseBar unitPrice={product.price} />
    </main>
  )
}

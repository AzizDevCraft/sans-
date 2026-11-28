import RuleHeading from "@/components/RuleHeading"
import type { ProductReviews } from "@/data/reviews/reviews"
import FeedbackInteractive from "./FeedbackInteractive"
import ReviewList from "./ReviewList"
import ReviewSummary from "./ReviewSummary"

type FeedbackSectionProps = {
  productSlug: string
  reviews: ProductReviews
}

export default function FeedbackSection({ productSlug, reviews }: FeedbackSectionProps) {
  const { summary, reviews: list } = reviews
  const isEmpty = summary.average === null || summary.count === 0

  return (
    <section
      className="flex flex-col gap-4 px-5 md:gap-6 md:px-0"
    >
      <RuleHeading title="Avis client" />
      <FeedbackInteractive productSlug={productSlug} isEmpty={isEmpty}>
        {summary.average !== null ? (
          <>
            <ReviewSummary average={summary.average} count={summary.count} />
            <ReviewList reviews={list} />
          </>
        ) : null}
      </FeedbackInteractive>
    </section>
  )
}

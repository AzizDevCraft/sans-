import type { ReviewSummary } from "@/data/reviews/reviews"

import StarRating from "@/components/StarRating"
import { formatDecimal } from "@/lib/format-number"

type ProductRatingProps = {
  average: ReviewSummary["average"]
  count: ReviewSummary["count"]
}

export default function ProductRating({ average, count }: ProductRatingProps) {
  if (average === null) return null

  return (
    <div className="flex items-center gap-3">
      <StarRating value={average} starClassName="size-6 xl:size-8" />
      <p className="text-base leading-[1.3] text-muted-foreground xl:text-xl xl:leading-normal">
        <span className="font-medium text-foreground">{formatDecimal(average, 1)}</span> · {count} avis
      </p>
    </div>
  )
}

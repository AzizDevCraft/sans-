"use server"

import { updateTag } from "next/cache"

import { createReview } from "@/data/reviews/reviews"

import { MIN_FILL_DURATION_MS, submitReviewSchema, type ReviewFormValues } from "../schemas/review"

type SubmitReviewField = keyof ReviewFormValues

export type SubmitReviewResult =
  | { ok: true }
  | {
      ok: false
      error: "VALIDATION"
      fieldErrors: Partial<Record<SubmitReviewField, string>>
    }
  | { ok: false; error: "PRODUCT_NOT_FOUND" | "SERVER_ERROR" }

const FIELDS: readonly SubmitReviewField[] = ["rating", "profile", "firstName", "message"]

function isSubmitReviewField(field: unknown): field is SubmitReviewField {
  return FIELDS.some((known) => known === field)
}

export async function submitReview(input: unknown): Promise<SubmitReviewResult> {
  const parsed = submitReviewSchema.safeParse(input)

  if (!parsed.success) {
    const fieldErrors: Partial<Record<SubmitReviewField, string>> = {}
    for (const issue of parsed.error.issues) {
      const field = issue.path[0]
      if (field === "productSlug") return { ok: false, error: "PRODUCT_NOT_FOUND" }
      // Anti-spam : ne pas révéler la détection.
      if (field === "website" || field === "fillDurationMs") return { ok: true }
      if (isSubmitReviewField(field)) fieldErrors[field] ??= issue.message
    }
    return { ok: false, error: "VALIDATION", fieldErrors }
  }

  const { productSlug, rating, profile, firstName, message, website, fillDurationMs } = parsed.data

  if (website || fillDurationMs < MIN_FILL_DURATION_MS) {
    return { ok: true }
  }

  try {
    const created = await createReview({
      productSlug,
      rating,
      profile,
      firstName: firstName ? firstName : null,
      message,
    })

    if (!created) return { ok: false, error: "PRODUCT_NOT_FOUND" }

    updateTag(`reviews:${productSlug}`)
    return { ok: true }
  } catch (error) {
    console.error("submitReview: échec de création de l'avis", error)
    return { ok: false, error: "SERVER_ERROR" }
  }
}

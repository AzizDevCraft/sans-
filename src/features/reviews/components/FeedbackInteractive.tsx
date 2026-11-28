"use client"

import { useRef, useState, type BaseSyntheticEvent, type ReactNode } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch, type DefaultValues } from "react-hook-form"

import { submitReview } from "../actions/submit-review"
import { reviewFormSchema, type ReviewFormValues } from "../schemas/review"
import ReviewEmptyState from "./ReviewEmptyState"
import ReviewFormAccordion from "./ReviewFormAccordion"

const DEFAULT_VALUES: DefaultValues<ReviewFormValues> = {
  rating: 0,
  firstName: "",
  message: "",
}

const FORM_FIELDS = [
  "rating",
  "profile",
  "firstName",
  "message",
] as const satisfies readonly (keyof ReviewFormValues)[]

const GLOBAL_ERRORS = {
  PRODUCT_NOT_FOUND: "Ce produit n'existe plus.",
  SERVER_ERROR: "Une erreur est survenue, veuillez réessayer.",
} as const

type FeedbackInteractiveProps = {
  productSlug: string
  isEmpty: boolean
  /** Résumé + liste d'avis (rendus côté serveur), affichés quand il y a des avis. */
  children: ReactNode
}

// Îlot client : l'état vide et l'accordéon partagent l'ouverture et la note présélectionnée.
// Fragment : les enfants restent directs de la section (gap inchangé).
export default function FeedbackInteractive({
  productSlug,
  isEmpty,
  children,
}: FeedbackInteractiveProps) {
  const [open, setOpen] = useState(false)
  const [globalError, setGlobalError] = useState<string | null>(null)
  const honeypotRef = useRef<HTMLInputElement>(null)
  // Anti-spam : horodatage de la première ouverture, conservé tant que l'avis n'est pas envoyé.
  const startedAtRef = useRef<number | null>(null)
  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: DEFAULT_VALUES,
  })
  // Source unique de la note : l'état vide et le formulaire restent synchronisés.
  const rating = useWatch({ control: form.control, name: "rating" })

  function handleOpenChange(next: boolean) {
    if (next) startedAtRef.current ??= performance.now()
    setOpen(next)
  }

  function handleRate(value: number) {
    form.setValue("rating", value, { shouldDirty: true, shouldValidate: form.formState.isSubmitted })
    handleOpenChange(true)
  }

  async function submitValues(values: ReviewFormValues) {
    setGlobalError(null)

    try {
      const result = await submitReview({
        ...values,
        productSlug,
        website: honeypotRef.current?.value ?? "",
        fillDurationMs: startedAtRef.current === null ? 0 : Math.round(performance.now() - startedAtRef.current),
      })

      if (result.ok) {
        form.reset(DEFAULT_VALUES)
        startedAtRef.current = null
        setOpen(false)
        return
      }

      if (result.error === "VALIDATION") {
        let isFirst = true
        for (const field of FORM_FIELDS) {
          const message = result.fieldErrors[field]
          if (!message) continue
          form.setError(field, { type: "server", message }, { shouldFocus: isFirst })
          isFirst = false
        }
        if (isFirst) setGlobalError(GLOBAL_ERRORS.SERVER_ERROR)
        return
      }

      setGlobalError(GLOBAL_ERRORS[result.error])
    } catch {
      setGlobalError(GLOBAL_ERRORS.SERVER_ERROR)
    }
  }

  function onSubmit(event?: BaseSyntheticEvent) {
    return form.handleSubmit(submitValues)(event)
  }

  return (
    <>
      {isEmpty ? <ReviewEmptyState value={rating} onRate={handleRate} /> : children}
      <ReviewFormAccordion
        open={open}
        onOpenChange={handleOpenChange}
        form={form}
        onSubmit={onSubmit}
        globalError={globalError}
        honeypotRef={honeypotRef}
      />
    </>
  )
}

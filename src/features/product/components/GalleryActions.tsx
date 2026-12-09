"use client"

import { useEffect, useState } from "react"

import CheckIcon from "@/components/icons/check-icon"
import ChevronLeftIcon from "@/components/icons/ChevronLeftIcon"
import Heart from "@/components/icons/StrokeHeart"
import ShareIcon from "@/components/icons/share-icon"

import { useHistoryBack } from "../hooks/use-history-back"
import GalleryActionButton from "./GalleryActionButton"

const COPIED_FEEDBACK_MS = 2000

type GalleryActionsProps = {
  title: string
}

export default function GalleryActions({ title }: GalleryActionsProps) {
  const handleBack = useHistoryBack("/boutique")
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS)
    return () => clearTimeout(timer)
  }, [isCopied])

  async function handleShare() {
    const url = window.location.href
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setIsCopied(true)
    } catch {
      // Copie refusée par le navigateur : l'icône reste inchangée.
    }
  }

  return (
    <div className="flex w-full items-center justify-between">
      <GalleryActionButton
        label="Retour"
        onClick={handleBack}
        className="pointer-events-auto md:hidden"
        icon={<ChevronLeftIcon aria-hidden="true" strokeWidth={1.75} className="size-6" />}
      />
      <div className="pointer-events-auto ml-auto flex items-center gap-4">
        {/* TODO(animation-builder): transition entre ShareIcon et CheckIcon (Phase 4, Mode B). */}
        <GalleryActionButton
          label="Partager"
          onClick={handleShare}
          icon={
            isCopied ? (
              <CheckIcon aria-hidden="true" strokeWidth={1.75} className="size-5" />
            ) : (
              <ShareIcon aria-hidden="true" strokeWidth={1.75} className="size-5" />
            )
          }
        />
        <GalleryActionButton
          label="Ajouter aux favoris"
          icon={<Heart aria-hidden="true" fill="none" strokeWidth={1.75} className="size-6" />}
        />
      </div>
      <span role="status" className="sr-only">
        {isCopied ? "Lien copié" : ""}
      </span>
    </div>
  )
}

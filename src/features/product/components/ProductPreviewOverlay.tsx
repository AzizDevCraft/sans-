"use client"

import type { ReactNode } from "react"
import { useRouter } from "next/navigation"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { useMediaQuery } from "@/hooks/use-media-query"

// Breakpoint tablet (`--breakpoint-md`) : bottom sheet en dessous, modal au-dessus.
const TABLET_UP = "(min-width: 46.5rem)"

type ProductPreviewOverlayProps = {
  title: string
  children: ReactNode
}

// Monté par la route interceptée : ouvert tant que la route est active, fermé par retour arrière.
export default function ProductPreviewOverlay({
  title,
  children,
}: ProductPreviewOverlayProps) {
  const router = useRouter()
  const isTabletUp = useMediaQuery(TABLET_UP)

  function handleOpenChange(open: boolean) {
    if (!open) router.back()
  }

  if (!isTabletUp) {
    return (
      <Sheet open onOpenChange={handleOpenChange}>
        <SheetContent
          side="bottom"
          aria-label={title}
          showCloseButton={false}
          className="items-center gap-6 rounded-t-lg bg-background px-5 pt-4 pb-6 shadow-none data-[side=bottom]:border-t-0"
        >
          <div aria-hidden="true" className="h-1.25 w-12 shrink-0 rounded-full bg-border" />
          {children}
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        aria-label={title}
        className="grid-rows-1 gap-0 overflow-hidden rounded-2xl bg-background p-0 ring-0 md:max-w-170 md:h-150.5 xl:max-w-225 xl:h-167.5"
      >
        {children}
      </DialogContent>
    </Dialog>
  )
}

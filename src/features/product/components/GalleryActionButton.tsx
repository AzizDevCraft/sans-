import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type GalleryActionButtonProps = {
  icon: ReactNode
  label: string
  onClick?: () => void
  className?: string
}

export default function GalleryActionButton({
  icon,
  label,
  onClick,
  className,
}: GalleryActionButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "rounded-full p-0.5 bg-muted text-foreground hover:bg-muted dark:hover:bg-muted xl:size-10.5",
        className
      )}
    >
      {icon}
    </Button>
  )
}

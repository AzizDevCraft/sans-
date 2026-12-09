import { cn } from "@/lib/utils"

type PaginationDotsProps = {
  count: number
  activeIndex: number
  onSelect: (index: number) => void
  className?: string
}

export default function PaginationDots({
  count,
  activeIndex,
  onSelect,
  className,
}: PaginationDotsProps) {
  return (
    <div
      role="group"
      aria-label="Choisir une image"
      className={cn("flex w-fit items-center justify-center gap-0.5 self-center", className)}
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Afficher l'image ${index + 1}`}
          aria-current={index === activeIndex ? "true" : undefined}
          onClick={() => onSelect(index)}
          className={cn(
            "h-1.25 cursor-pointer rounded-full bg-accent",
            index === activeIndex ? "w-4" : "w-1.25"
          )}
        />
      ))}
    </div>
  )
}

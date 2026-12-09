import { cn } from "@/lib/utils"

interface QuantityStepperProps {
  value: number
  onChange?: (value: number) => void
  min?: number
  max?: number
  className?: string
}

export default function QuantityStepper({
  value,
  onChange,
  min,
  max,
  className,
}: QuantityStepperProps) {
  return (
    <div
      role="group"
      aria-label="Quantité"
      className={cn(
        "flex h-13 items-center gap-3 rounded-sm bg-card-alt px-2 py-1",
        className
      )}
    >
      <button
        type="button"
        aria-label="Diminuer la quantité"
        disabled={min !== undefined && value <= min}
        onClick={() => onChange?.(value - 1)}
        className="p-1 text-base font-semibold text-card-foreground disabled:opacity-50"
      >
        -
      </button>
      <span aria-live="polite" className="p-1 text-xl font-semibold text-muted-foreground">
        {value}
      </span>
      <button
        type="button"
        aria-label="Augmenter la quantité"
        disabled={max !== undefined && value >= max}
        onClick={() => onChange?.(value + 1)}
        className="flex size-10 items-center justify-center rounded-[0.25rem] bg-background text-xl font-medium text-card-foreground"
      >
        +
      </button>
    </div>
  )
}

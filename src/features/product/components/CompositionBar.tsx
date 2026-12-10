import { cn } from "@/lib/utils"

type CompositionBarSegment = {
  key: string
  color: string
  share: number
}

type CompositionBarProps = {
  segments: CompositionBarSegment[]
}

export default function CompositionBar({ segments }: CompositionBarProps) {
  const visible = segments.filter(({ share }) => share > 0)

  return (
    <div aria-hidden="true" className="flex h-4 w-full gap-1">
      {visible.map(({ key, color, share }, index) => (
        <div
          key={key}
          className={cn(
            "min-w-0",
            color,
            index === 0 && "rounded-l-full",
            index === visible.length - 1 && "rounded-r-full"
          )}
          style={{ flex: `${share} 1 0%` }}
        />
      ))}
    </div>
  )
}

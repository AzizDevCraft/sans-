import RuleHeading from "@/components/RuleHeading"
import { cn } from "@/lib/utils"

type ProductDescriptionProps = {
  description: string
  className?: string
}

export default function ProductDescription({
  description,
  className,
}: ProductDescriptionProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-4", className)}>
      <RuleHeading title="Description" />
      <p className="text-base leading-6 text-muted-foreground md:leading-[1.6]">
        {description}
      </p>
    </div>
  )
}

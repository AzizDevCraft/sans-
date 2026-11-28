import CheckBox from "@/components/icons/checkBox"
import RuleHeading from "@/components/RuleHeading"

type BenefitsSectionProps = {
  benefits: string[]
}

export default function BenefitsSection({ benefits }: BenefitsSectionProps) {
  if (benefits.length === 0) return null

  return (
    <section className="flex w-full min-w-0 flex-col gap-4 xl:gap-5">
      <RuleHeading title="Pourquoi on l'aime" />
      <ul className="flex flex-col gap-4 md:flex-row md:flex-wrap md:gap-5 xl:flex-col xl:flex-nowrap xl:gap-3">
        {benefits.map((benefit) => (
          <li
            key={benefit}
            className="flex min-w-0 items-end gap-3 md:min-w-62.5"
          >
            <CheckBox aria-hidden="true" className="size-5 shrink-0 text-card-foreground" />
            <span className="min-w-0 flex-1 text-base leading-[1.3] text-muted-foreground">
              {benefit}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

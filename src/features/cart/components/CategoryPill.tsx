import type { Route } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

interface CategoryPillProps {
  label: string
  href: Route
  icon?: ReactNode
}

// bordure compensée dans le padding (44px mobile / 54px md+) ; gap 4px pour tenir sur une ligne à 390px, 8px dès 400px ;
// mobile : grandit dans son <li>, contenu centré ; md+ : aligné à gauche
export default function CategoryPill({ label, href, icon }: CategoryPillProps) {
  return (
    <Link
      href={href}
      className="inline-flex max-w-full min-w-0 grow items-center justify-center gap-1 min-[400px]:gap-2 rounded-full border border-ring px-2.25 py-1.75 text-base leading-[1.3] font-medium text-muted-foreground md:flex md:w-full md:grow-0 md:justify-start md:gap-3 md:px-2.75 md:py-2.75 md:text-xl md:leading-normal md:font-normal"
    >
      {icon}
      <span className="min-w-0 truncate capitalize">{label}</span>
    </Link>
  )
}

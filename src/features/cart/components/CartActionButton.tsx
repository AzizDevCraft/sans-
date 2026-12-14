import type { Route } from "next"
import type { ReactNode } from "react"

import { Button, type ButtonProps } from "@/components/ui/button"
import { ButtonLink } from "@/components/ui/button-link"
import { cn } from "@/lib/utils"

interface CartActionButtonBaseProps {
  variant: "primary" | "secondary"
  icon: ReactNode
  label: string
  className?: string
}

interface CartActionLinkProps extends CartActionButtonBaseProps {
  href: Route
  onClick?: never
}

interface CartActionButtonOnlyProps extends CartActionButtonBaseProps {
  href?: undefined
  onClick?: ButtonProps["onClick"]
}

type CartActionButtonProps = CartActionLinkProps | CartActionButtonOnlyProps

// 54 / label 20 / icône 32 / padding 11-44 (hors base-4, conservés) / rayon 8
const ACTION_CLASSES =
  "h-13.5 w-full gap-4 rounded-sm px-11 py-3 text-xl leading-[1.3] font-semibold [&_svg:not([class*='size-'])]:size-8"

export default function CartActionButton({
  variant,
  icon,
  label,
  href,
  onClick,
  className,
}: CartActionButtonProps) {
  const classes = cn(ACTION_CLASSES, className)

  if (href !== undefined) {
    return (
      <ButtonLink href={href} variant={variant} className={classes}>
        {icon}
        {label}
      </ButtonLink>
    )
  }

  return (
    <Button variant={variant} onClick={onClick} className={classes}>
      {icon}
      {label}
    </Button>
  )
}

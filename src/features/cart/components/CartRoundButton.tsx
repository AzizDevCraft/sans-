import type { ButtonHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export type CartRoundButtonVariant = "default" | "destructive"

export interface CartRoundButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  variant: CartRoundButtonVariant
  "aria-label": string
}

// Zone de clic 44x44 autour d'un cercle de 24
export default function CartRoundButton({
  variant,
  className,
  children,
  ...props
}: CartRoundButtonProps) {
  return (
    <button
      type="button"
      className={cn("inline-flex shrink-0 items-center justify-center p-2.5 disabled:pointer-events-none disabled:opacity-50", className)}
      {...props}
    >
      <span
        className={cn(
          "flex size-6 items-center justify-center rounded-full border",
          variant === "destructive"
            ? "border-destructive text-destructive"
            : "border-ring text-foreground"
        )}
      >
        {children}
      </span>
    </button>
  )
}

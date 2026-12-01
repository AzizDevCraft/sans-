"use client"

import type { MouseEvent } from "react"

import { ButtonLink, type ButtonLinkProps } from "@/components/ui/button-link"

export default function FullPageLink({ href, onClick, target, ...props }: ButtonLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== "_self")
    ) {
      return
    }
    event.preventDefault()
    window.location.assign(event.currentTarget.href)
  }

  return (
    <ButtonLink href={href} target={target} prefetch={false} onClick={handleClick} {...props} />
  )
}

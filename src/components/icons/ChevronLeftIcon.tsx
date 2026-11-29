import type { IconProps } from "@/config/types"

export default function ChevronLeftIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M25 10L15 20L25 30" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

import type { IconProps } from "@/config/types"

export default function MinusIcon(props: IconProps) {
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
      <path d="M2 20H38" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

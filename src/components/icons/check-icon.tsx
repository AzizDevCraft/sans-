import type { IconProps } from "@/config/types"

export default function CheckIcon(props: IconProps) {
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
      <path d="M6.667 20L16.667 30L33.333 10" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

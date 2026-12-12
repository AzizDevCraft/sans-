import type { IconProps } from "@/config/types"

export default function BagShoppingIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g transform="translate(-4.828 -4.828) scale(0.621)" strokeWidth={5}>
        <path d="M50.6667 34.7V24.1C50.6667 21.2887 49.5429 18.5926 47.5425 16.6047C45.5421 14.6168 42.829 13.5 40 13.5C37.171 13.5 34.4579 14.6168 32.4575 16.6047C30.4571 18.5926 29.3333 21.2887 29.3333 24.1V34.7M16 26.75V55.9C16 58.7113 17.1238 61.4074 19.1242 63.3953C21.1246 65.3832 23.8377 66.5 26.6667 66.5H53.3333C56.1623 66.5 58.8754 65.3832 60.8758 63.3953C62.8762 61.4074 64 58.7113 64 55.9V26.75H16Z" />
      </g>
    </svg>
  )
}

import type { IconProps } from "@/config/types"

export default function ShareIcon(props: IconProps) {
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
      <g transform="translate(5.6 2) scale(1.8)">
        <path
          d="M7.93333 1V12.2667M4.46667 4.46667L7.93333 1L11.4 4.46667M1 9.66667V16.6C1 17.0597 1.18262 17.5006 1.50768 17.8257C1.83274 18.1507 2.27362 18.3333 2.73333 18.3333H13.1333C13.593 18.3333 14.0339 18.1507 14.359 17.8257C14.684 17.5006 14.8667 17.0597 14.8667 16.6V9.66667"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}

import type { IconProps } from "@/config/types"

export default function PencilIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <g transform="translate(2 2) scale(1.385)">
        <path d="M21.777 7.92828L9.426 20.2793C7.8585 21.8468 7.074 22.6313 6.1185 23.1653C5.163 23.6993 2.907 24.2363 0.75 24.7493C1.263 22.5908 1.8 20.3363 2.334 19.3808C2.86517 18.4303 3.64419 17.6506 5.19514 16.0982L5.22 16.0733L17.571 3.72228L19.674 1.62078C20.2315 1.06323 20.9877 0.75 21.7762 0.75C22.5647 0.75 23.3209 1.06323 23.8785 1.62078C24.436 2.17833 24.7493 2.93453 24.7493 3.72303C24.7493 4.51153 24.436 5.26773 23.8785 5.82528L21.777 7.92828ZM17.571 3.72228L21.777 7.92828" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.25 24.7493H20.25" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </g>
    </svg>
  )
}

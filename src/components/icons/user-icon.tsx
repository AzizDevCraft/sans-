import type { IconProps } from "@/config/types"

export default function UserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <g transform="translate(5.273 2) scale(1.636)">
        <path d="M12.75 4.75C12.75 6.95914 10.9591 8.75 8.75 8.75C6.54086 8.75 4.75 6.95914 4.75 4.75C4.75 2.54086 6.54086 0.75 8.75 0.75C10.9591 0.75 12.75 2.54086 12.75 4.75Z" stroke="currentColor" strokeWidth={1.5} />
        <path d="M16.748 16.75C16.7493 16.586 16.75 16.4193 16.75 16.25C16.75 13.765 13.168 11.75 8.75 11.75C4.332 11.75 0.75 13.765 0.75 16.25C0.75 18.735 0.75 20.75 8.75 20.75C10.981 20.75 12.59 20.593 13.75 20.313" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </g>
    </svg>
  )
}

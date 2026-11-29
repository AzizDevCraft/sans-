import type { IconProps } from "@/config/types"

// Trait en px écran (non-scaling-stroke) : `strokeWidth` se règle depuis l'appel.
export default function Heart(props: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g transform="translate(2.783 5.913) scale(3.13)">
        <path
          d="M1.23224 1.1863C1.00009 1.40388 0.815942 1.66218 0.690303 1.94647C0.564665 2.23075 0.5 2.53545 0.5 2.84315C0.5 3.15086 0.564665 3.45556 0.690303 3.73984C0.815942 4.02412 1.00009 4.28243 1.23224 4.50001L5.5 8.5L9.76777 4.50001C10.2366 4.06058 10.5 3.4646 10.5 2.84315C10.5 2.22171 10.2366 1.62572 9.76777 1.1863C9.29892 0.746873 8.66304 0.500006 7.99999 0.500006C7.33695 0.500006 6.70107 0.746873 6.23222 1.1863L5.5 1.87258L4.76778 1.1863C4.53564 0.968715 4.26004 0.796119 3.95672 0.678363C3.65341 0.560608 3.32832 0.5 3.00001 0.5C2.67171 0.5 2.34662 0.560608 2.0433 0.678363C1.73999 0.796119 1.46439 0.968715 1.23224 1.1863Z"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}

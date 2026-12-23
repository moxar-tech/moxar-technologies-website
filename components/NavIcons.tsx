// Placeholder icons. Replace the shapes inside each <svg> with your own.
type Props = { className?: string }

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const

export const HomeIcon = ({ className }: Props) => (
  <svg
    {...base}
    className={className}
  >
    <path d="M3 11l9-8 9 8" />
    <path d="M5 10v10h14V10" />
    <path d="M10 20v-6h4v6" />
  </svg>
)

export const ServicesIcon = ({ className }: Props) => (
  <svg
    {...base}
    className={className}
  >
    <rect
      x="6"
      y="6"
      width="12"
      height="12"
      rx="2"
    />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </svg>
)

export const AboutIcon = ({ className }: Props) => (
  <svg
    {...base}
    className={className}
  >
    <circle
      cx="9"
      cy="8"
      r="3.5"
    />
    <path d="M2.5 20a6.5 6.5 0 0113 0" />
    <path d="M16 5a3.5 3.5 0 010 6.5M18 14.5a6 6 0 013.5 5.5" />
  </svg>
)

export const PortfolioIcon = ({ className }: Props) => (
  <svg
    {...base}
    className={className}
  >
    <rect
      x="3"
      y="4"
      width="18"
      height="16"
      rx="2"
    />
    <path d="M3 9h18M9 13l-2 2 2 2M15 13l2 2-2 2" />
  </svg>
)

export const ContactIcon = ({ className }: Props) => (
  <svg
    {...base}
    className={className}
  >
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
    />
    <path d="M4 7l8 6 8-6" />
  </svg>
)

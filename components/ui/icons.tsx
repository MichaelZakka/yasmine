import type { SVGProps } from 'react'

import type { SocialPlatform } from '@/lib/types'

/*
 * Inline SVG icons, drawn as hairlines on a 24-unit grid so they sit
 * comfortably beside Manrope labels. Decorative by default (aria-hidden):
 * give the surrounding link or button an accessible name instead.
 */

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string }

function Svg({ size = 20, strokeWidth = 1.4, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

/* ── Interface ──────────────────────────────────────────────────────────── */

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15" />
      <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    </Svg>
  )
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 12H5" />
      <path d="M10.5 6.5 5 12l5.5 5.5" />
    </Svg>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </Svg>
  )
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4v15" />
      <path d="m6.5 13.5 5.5 5.5 5.5-5.5" />
    </Svg>
  )
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 20V5" />
      <path d="M6.5 10.5 12 5l5.5 5.5" />
    </Svg>
  )
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m15 5-7 7 7 7" />
    </Svg>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m9 5 7 7-7 7" />
    </Svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Svg>
  )
}

/** Two hairlines, the lower one offset as if catching light from the left */
export function MenuIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 9.5h17" />
      <path d="M9.5 14.5h11" />
    </Svg>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Svg>
  )
}

export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </Svg>
  )
}

export function DownloadIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4v11" />
      <path d="m7 10.5 5 5 5-5" />
      <path d="M5 19.5h14" />
    </Svg>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Svg>
  )
}

export function MinusIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14" />
    </Svg>
  )
}

/* ── Social platforms ───────────────────────────────────────────────────── */

export function InstagramIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function LinkedInIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M8 10.5V17" />
      <circle cx="8" cy="7.6" r="1" fill="currentColor" stroke="none" />
      <path d="M11.6 17v-6.5M11.6 13.4c0-1.6 1.2-2.9 2.8-2.9s2.6 1.2 2.6 2.9V17" />
    </Svg>
  )
}

export function BehanceIcon(props: IconProps) {
  return (
    <Svg {...props}>
      {/* "B" */}
      <path d="M3 6.5v11M3 6.5h4.6a2.5 2.5 0 0 1 0 5H3M3 11.5h5.2a3 3 0 0 1 0 6H3" />
      {/* "e" */}
      <path d="M14 14.3h6.6a3.3 3.3 0 1 0-.9 2.3" />
      {/* the bar above the "e" */}
      <path d="M14.6 8.6h5.4" />
    </Svg>
  )
}

export function ArtStationIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.4 17.3h12.3l1.8 3.1H5.3a1.6 1.6 0 0 1-1.4-.8Z" />
      <path d="M9.6 3.6h3.7a1.7 1.7 0 0 1 1.5.9l6.9 11.9a1.7 1.7 0 0 1 0 1.7l-1.6 2.7Z" />
      <path d="m7.6 7.4 4.7 8.1H2.9Z" />
    </Svg>
  )
}

const socialIcons: Record<SocialPlatform, (props: IconProps) => React.JSX.Element> = {
  instagram: InstagramIcon,
  behance: BehanceIcon,
  artstation: ArtStationIcon,
  linkedin: LinkedInIcon,
}

export function SocialIcon({ platform, ...props }: IconProps & { platform: SocialPlatform }) {
  const Icon = socialIcons[platform]
  return <Icon {...props} />
}

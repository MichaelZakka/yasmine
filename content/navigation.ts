import type { NavItem } from '@/lib/types'

/*
 * Site navigation: in the header, the phone menu and the footer.
 * Reorder or rename freely. An `href` must point to a page that exists,
 * otherwise the build stops with an error (a safety net against broken links).
 */
export const mainNav: NavItem[] = [
  { label: 'Paintings', href: '/paintings' },
  { label: 'Stitch', href: '/stitch' },
  { label: 'Digital', href: '/digital' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

'use client'

import { usePathname } from 'next/navigation'

import type { NavItem } from '@/lib/types'

import { NavLinks } from './NavLinks'

/** NavLinks that know which page is open. Rendered inside <Suspense>. */
export function ActiveNavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  return <NavLinks items={items} currentPath={pathname} />
}

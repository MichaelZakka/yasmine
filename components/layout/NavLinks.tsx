import Link from 'next/link'

import type { NavItem } from '@/lib/types'

import styles from './Header.module.css'

type NavLinksProps = {
  items: NavItem[]
  /** The current pathname; omitted while it is still unknown */
  currentPath?: string
}

export function isActivePath(href: string, currentPath: string | undefined) {
  if (!currentPath) return false
  if (href === '/') return currentPath === '/'
  return currentPath === href || currentPath.startsWith(`${href}/`)
}

export function NavLinks({ items, currentPath }: NavLinksProps) {
  return (
    <ul role="list" className={styles.navList}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={styles.navLink}
            aria-current={isActivePath(item.href, currentPath) ? 'page' : undefined}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

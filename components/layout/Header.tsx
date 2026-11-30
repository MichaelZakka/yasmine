import Link from 'next/link'
import { Suspense } from 'react'

import { LitText } from '@/components/light/LitText'
import { mainNav } from '@/content/navigation'
import { site } from '@/content/site'

import { ActiveNavLinks } from './ActiveNavLinks'
import styles from './Header.module.css'
import { HeaderShell } from './HeaderShell'
import { NavLinks } from './NavLinks'
import { MenuButton } from './SiteMenu'

/** The site header: the name as the wordmark, and the navigation. */
export function Header() {
  return (
    <HeaderShell className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.name}>
          <LitText>{site.name}</LitText>
          <span className="visually-hidden">, home</span>
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          {/* The current page needs the URL; until it is known no link is marked. */}
          <Suspense fallback={<NavLinks items={mainNav} />}>
            <ActiveNavLinks items={mainNav} />
          </Suspense>
        </nav>

        <MenuButton className={styles.menuButton} />
      </div>
    </HeaderShell>
  )
}

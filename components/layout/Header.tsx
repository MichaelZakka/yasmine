import Link from 'next/link'
import { Suspense } from 'react'

import { mainNav } from '@/content/navigation'
import { site } from '@/content/site'
import { SocialIcon } from '@/components/ui/icons'

import { ActiveNavLinks } from './ActiveNavLinks'
import styles from './Header.module.css'
import { HeaderShell } from './HeaderShell'
import { NavLinks } from './NavLinks'
import { MenuButton } from './SiteMenu'

/**
 * The site header: the same composition as the hero's top bar (name,
 * divider, tagline, navigation), so it looks identical before and after
 * scrolling.
 */
export function Header() {
  return (
    <HeaderShell className={styles.header}>
      <div className={styles.inner} style={{ '--nav-count': mainNav.length } as React.CSSProperties}>
        <div className={styles.identity}>
          <Link href="/" className={styles.name}>
            {site.name}
            <span className="visually-hidden">, home</span>
          </Link>
          <p className={styles.tagline}>
            {[site.hero.tagline[0], site.hero.tagline[1]]
              .join(' ')
              .replace(/,?\s+and\s+/, ', ')
              .split(/,\s*/)
              .join(' · ')}
          </p>
        </div>

        <nav aria-label="Main" className={styles.nav}>
          {/* The current page needs the URL; until it is known no link is marked. */}
          <Suspense fallback={<NavLinks items={mainNav} />}>
            <ActiveNavLinks items={mainNav} />
          </Suspense>
        </nav>

        {site.socials.length > 0 ? (
          <ul role="list" className={styles.socials}>
            {site.socials.map((social) => (
              <li key={`${social.platform}-${social.url}`}>
                <a
                  className={styles.socialLink}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`${social.label} (opens in a new tab)`}
                  title={social.label}
                >
                  <SocialIcon platform={social.platform} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <MenuButton className={styles.menuButton} />
      </div>
    </HeaderShell>
  )
}

import Link from 'next/link'

import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge'
import { Container } from '@/components/ui/Container'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { mainNav } from '@/content/navigation'
import { site } from '@/content/site'
import { BUILD_YEAR } from '@/lib/year'

import styles from './Footer.module.css'

/**
 * The site footer, quiet and in shadow:
 *
 *   Yasmine Al Masry          Quick links        Contact
 *   Painter, embroiderer…     Home               yasmine…@gmail.com
 *   • Commissions open        Paintings          Damascus, Syria
 *   Taking portrait…          Stitch …           Instagram  Behance …
 *   ──────────────────────────────────────────────────────────────────
 *   © 2026 Yasmine Al Masry. All artworks © the artist.    Back to top
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container size="wide">
        <div className={styles.columns}>
          <section className={styles.identity} aria-label="About this site">
            <p className={styles.name}>{site.name}</p>
            <p className={styles.role}>{site.role}</p>
            <div className={styles.status}>
              <AvailabilityBadge status={site.availability.status} label={site.availability.label} />
              <p>{site.availability.detail}</p>
            </div>
          </section>

          <nav className={styles.column} aria-labelledby="footer-links">
            <h2 id="footer-links" className={styles.heading}>
              Quick links
            </h2>
            <ul role="list" className={styles.links}>
              <li>
                <Link href="/" className={styles.link}>
                  Home
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className={styles.column} aria-labelledby="footer-contact">
            <h2 id="footer-contact" className={styles.heading}>
              Contact
            </h2>
            <a className={styles.email} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className={styles.location}>{site.location}</p>
            <SocialLinks socials={site.socials} className={styles.socials} />
          </section>
        </div>

        <div className={styles.bottom}>
          <p>
            © {BUILD_YEAR} {site.name}. All artworks © the artist; please ask before reproducing.
          </p>
          <a href="#top" className={styles.top}>
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  )
}

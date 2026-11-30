import Link from 'next/link'

import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge'
import { Container } from '@/components/ui/Container'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { home } from '@/content/pages'
import { site } from '@/content/site'

import styles from './Commissions.module.css'

/**
 * The close of the page: commissions on the left, and how to get in touch
 * on the right.
 *
 *   • Commissions open                Let's talk
 *   Commissions                       For commissions, exhibitions…
 *   A portrait in oil, a piece…       Email      yasmine…@gmail.com
 *   Start a conversation              Studio     Damascus, Syria
 *   How commissions work              Elsewhere  Instagram  Behance …
 */
export function Commissions() {
  const { commissions } = home

  return (
    <Container as="section" className={styles.section} aria-labelledby="commissions-title">
      <div className={styles.layout}>
        <div className={styles.offer}>
          <AvailabilityBadge status={site.availability.status} label={site.availability.label} />
          <h2 id="commissions-title" className="heading">
            {commissions.title}
          </h2>
          <p className={styles.text}>{commissions.text}</p>
          <div className={styles.links}>
            <Link href="/contact" className={styles.primary}>
              {commissions.primaryLabel}
            </Link>
            <Link href="/services" className={styles.secondary}>
              {commissions.secondaryLabel}
            </Link>
          </div>
        </div>

        <div className={styles.talk}>
          <h3 id="talk-title" className={styles.talkTitle}>
            {commissions.talkTitle}
          </h3>
          <p className={styles.talkText}>{commissions.talkText}</p>
          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>Email</dt>
              <dd>
                <a className={styles.email} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>Studio</dt>
              <dd>{site.location}</dd>
            </div>
            {site.socials.length > 0 ? (
              <div className={styles.detail}>
                <dt>Elsewhere</dt>
                <dd>
                  <SocialLinks socials={site.socials} className={styles.socials} />
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </Container>
  )
}

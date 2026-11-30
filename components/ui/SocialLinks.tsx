import { cn } from '@/lib/cn'
import type { SocialLink } from '@/lib/types'

import styles from './SocialLinks.module.css'

type SocialLinksProps = {
  socials: SocialLink[]
  className?: string
}

/** Profiles elsewhere, as plain text links */
export function SocialLinks({ socials, className }: SocialLinksProps) {
  if (socials.length === 0) return null

  return (
    <ul role="list" className={cn(styles.list, className)}>
      {socials.map((social) => (
        <li key={`${social.platform}-${social.url}`}>
          <a className={styles.link} href={social.url} target="_blank" rel="noopener noreferrer me">
            {social.label}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

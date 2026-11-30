import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import styles from './LitText.module.css'

type LitTextProps = {
  children: ReactNode
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3'
  /** 'view': comes up from near-dark once, as it scrolls into view */
  reveal?: 'view' | 'none'
  id?: string
  className?: string
}

/**
 * Text lit by the overhead lamp: white at the top of the letters, falling to
 * warm grey at the bottom. Only for the artist's name and artwork titles.
 * Every other piece of text is flat white or muted.
 */
export function LitText({ children, as: Tag = 'span', reveal = 'none', id, className }: LitTextProps) {
  return (
    <Tag
      id={id}
      className={cn(styles.lit, className)}
      data-light={reveal}
      data-reveal={reveal === 'view' ? '' : undefined}
    >
      {/* An inline span, so each wrapped line gets its own light */}
      <span className={styles.ink}>{children}</span>
    </Tag>
  )
}

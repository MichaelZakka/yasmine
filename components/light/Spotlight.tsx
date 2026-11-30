import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'

import styles from './Spotlight.module.css'

export type LightReveal = 'view' | 'load' | 'none'

type SpotlightProps = {
  children: ReactNode
  /**
   * When the light comes up:
   * 'view': once, as it scrolls into view (portraits) ·
   * 'load': on arrival (the name in the hero) ·
   * 'none': always on.
   */
  reveal?: LightReveal
  /** Sizes the pool of light (`--spot-w`, `--spot-h`) and sets its
   *  strength (`--spot-strength`, 0–1) */
  className?: string
  style?: CSSVars
}

/**
 * The overhead lamp. A pool of light, a radial gradient anchored at the top
 * centre of what it lights, fading lamp → rust → oxblood → void. The pool
 * sits behind the content and below the vignette; the lit subject comes up
 * from near-dark as the lamp warms.
 *
 * Only for the three lit things: self portraits, the name, artwork titles.
 * Server component: the reveal is driven by <RevealObserver> (data-reveal),
 * and without JavaScript everything is simply lit.
 */
export function Spotlight({ children, reveal = 'view', className, style }: SpotlightProps) {
  return (
    <div
      className={cn(styles.spotlight, className)}
      data-light={reveal}
      data-reveal={reveal === 'view' ? '' : undefined}
      style={style}
    >
      <span className={styles.pool} aria-hidden="true" />
      <div className={styles.subject}>{children}</div>
    </div>
  )
}

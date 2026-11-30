import { AmbientLight } from '@/components/light/AmbientLight'
import { LanternCursor } from '@/components/light/LanternCursor'

import styles from './Atmosphere.module.css'

/**
 * The room itself: darkness, one warm light from the upper-left, a
 * soft vignette and canvas grain. It sits BEHIND all
 * content, so artworks and text are never tinted or filtered by it.
 */
export function Atmosphere() {
  return (
    <div className={styles.atmosphere} aria-hidden="true">
      <AmbientLight />
      <LanternCursor />
      <div className={styles.vignette} />
      <div className={styles.grain} />
    </div>
  )
}

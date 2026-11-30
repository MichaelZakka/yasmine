'use client'

import { m, useScroll, useTransform } from 'motion/react'
import { usePathname } from 'next/navigation'

import styles from './AmbientLight.module.css'

/** Routes that bring their own light (the home hero has a restrained one). */
const DARK_ROUTES = new Set(['/'])

/**
 * The room's single light source: a layered pool from the upper-left that
 * falls from warm russet through burgundy into umber. It shifts subtly as the
 * visitor descends the page. On touch screens, where there is no lantern, a
 * second, gentler light wanders across the wall with the scroll.
 */
export function AmbientLight() {
  const pathname = usePathname()
  const { scrollY } = useScroll()

  const descent = useTransform(scrollY, [0, 3200], [0, 1], { clamp: true })
  const x = useTransform(descent, [0, 1], ['0vw', '4vw'])
  const y = useTransform(descent, [0, 1], ['0vh', '10vh'])
  const opacity = useTransform(descent, [0, 1], [1, 0.72])

  const wanderX = useTransform(scrollY, (value) => {
    const phase = 0.5 - 0.5 * Math.cos(value / 680)
    return `${(16 + 52 * phase).toFixed(2)}vw`
  })

  return (
    <div className={styles.ambient} data-dark={DARK_ROUTES.has(pathname) ? 'true' : undefined}>
      <m.div className={styles.pool} style={{ x, y, opacity }} />
      <m.div className={styles.wander} style={{ x: wanderX }} />
    </div>
  )
}

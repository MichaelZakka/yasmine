'use client'

import { m, useReducedMotion, useSpring } from 'motion/react'
import { useRef, type PointerEvent } from 'react'

import { cn } from '@/lib/cn'

import styles from './YearPill.module.css'

const MAX_PULL = 6 // px

const clamp = (value: number) => Math.max(-MAX_PULL, Math.min(MAX_PULL, value))

/** An outlined stadium holding the year; it leans gently toward the cursor. */
export function YearPill({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const spring = { stiffness: 240, damping: 20, mass: 0.6 }
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const pill = ref.current
    if (reduceMotion || event.pointerType !== 'mouse' || !pill) return
    const rect = pill.getBoundingClientRect()
    x.set(clamp((event.clientX - (rect.left + rect.width / 2)) * 0.16))
    y.set(clamp((event.clientY - (rect.top + rect.height / 2)) * 0.32))
  }

  const onPointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.div
      ref={ref}
      className={cn(styles.pill, className)}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <svg className={styles.outline} viewBox="0 0 110 35" preserveAspectRatio="none" aria-hidden="true">
        <rect x="0.75" y="0.75" width="108.5" height="33.5" rx="16.75" pathLength={1} />
      </svg>
      <p className={styles.text}>{text}</p>
    </m.div>
  )
}

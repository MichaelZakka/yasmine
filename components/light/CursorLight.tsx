'use client'

import { useEffect, useRef } from 'react'

import styles from './CursorLight.module.css'

/** How quickly the light catches up with the cursor (0–1 per frame) */
const FOLLOW = 0.18

/**
 * A small, soft white glow under the cursor. It sits behind the content
 * (with the other lights), so it brightens the room but never the text or
 * the artworks. Only for a mouse or trackpad, and off when the visitor
 * prefers reduced motion. Position is written straight to CSS variables,
 * so moving the mouse never re-renders React.
 */
export function CursorLight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const light = ref.current
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!light || !finePointer.matches || reducedMotion.matches) return

    let targetX = 0
    let targetY = 0
    let x = 0
    let y = 0
    let frame = 0
    let placed = false

    const tick = () => {
      x += (targetX - x) * FOLLOW
      y += (targetY - y) * FOLLOW
      light.style.setProperty('--cursor-x', `${x}px`)
      light.style.setProperty('--cursor-y', `${y}px`)
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(tick) : 0
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      targetX = event.clientX
      targetY = event.clientY
      if (!placed) {
        // First move: appear where the cursor is, without gliding in
        x = targetX
        y = targetY
        placed = true
      }
      light.dataset.on = 'true'
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onLeave = () => {
      light.dataset.on = 'false'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className={styles.light} data-on="false" aria-hidden="true" />
}

'use client'

import { useEffect } from 'react'

import { publishLight } from '@/lib/light'

/** Fraction of the remaining distance covered each frame: the light's weight. */
const INERTIA = 0.11

/**
 * Tracks where the visitor looks: the cursor position, eased with inertia in
 * requestAnimationFrame, published for the hero's lit type and depth layers.
 * It draws nothing itself (no glow follows the cursor). Desktop with a fine
 * pointer only, and never when reduced motion is preferred. Moving the mouse
 * never re-renders React.
 */
export function LanternCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let enabled = false
    let frame = 0
    // Start where the room's light already falls: high on the left.
    let targetX = window.innerWidth * 0.2
    let targetY = window.innerHeight * 0.18
    let x = targetX
    let y = targetY

    const tick = () => {
      frame = 0
      x += (targetX - x) * INERTIA
      y += (targetY - y) * INERTIA
      publishLight({
        x,
        y,
        nx: (x / window.innerWidth) * 2 - 1,
        ny: (y / window.innerHeight) * 2 - 1,
      })
      if (Math.abs(targetX - x) > 0.25 || Math.abs(targetY - y) > 0.25) {
        frame = requestAnimationFrame(tick)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      targetX = event.clientX
      targetY = event.clientY
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const sync = () => {
      const shouldRun = finePointer.matches && !reducedMotion.matches
      if (shouldRun === enabled) return
      enabled = shouldRun
      if (shouldRun) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
      } else {
        window.removeEventListener('pointermove', onPointerMove)
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    sync()
    finePointer.addEventListener('change', sync)
    reducedMotion.addEventListener('change', sync)

    return () => {
      finePointer.removeEventListener('change', sync)
      reducedMotion.removeEventListener('change', sync)
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return null
}

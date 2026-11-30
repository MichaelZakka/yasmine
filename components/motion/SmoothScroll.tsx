'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

import { setLenis } from '@/lib/smooth-scroll'

/**
 * Weighted, calm smooth scrolling for mouse wheels and trackpads. Touch
 * scrolling stays native. Never runs when reduced motion is preferred.
 * Renders nothing: the instance is created imperatively so toggling it
 * never re-mounts the page.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null

    const start = () => {
      if (lenis) return
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.085, // a little heavier than the default 0.1: deliberate, not floaty
        wheelMultiplier: 0.9,
        smoothWheel: true,
        syncTouch: false,
        // Stop gliding the moment an internal link is clicked, so the next
        // page always starts where the router puts it.
        stopInertiaOnNavigate: true,
      })
      setLenis(lenis)
    }

    const stop = () => {
      lenis?.destroy()
      lenis = null
      setLenis(null)
    }

    const sync = () => (reducedMotion.matches ? stop() : start())
    sync()
    reducedMotion.addEventListener('change', sync)

    return () => {
      reducedMotion.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return null
}

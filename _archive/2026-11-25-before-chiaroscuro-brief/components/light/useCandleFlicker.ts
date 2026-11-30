'use client'

import { useEffect, type RefObject } from 'react'

/**
 * An extremely subtle, randomised flicker in a light's intensity, like a
 * candle flame. Runs only while the element is on screen and the tab is
 * visible; never when reduced motion is preferred. Animates opacity only.
 */
export function useCandleFlicker(ref: RefObject<HTMLElement | null> | null) {
  useEffect(() => {
    const element = ref?.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let timer = 0
    let level = 1
    let running = false
    let onScreen = false

    const step = () => {
      // Mostly near full strength, with the occasional deeper dip.
      const deepDip = Math.random() < 0.08
      const target = deepDip ? 0.7 + Math.random() * 0.08 : 0.86 + Math.random() * 0.14
      const duration = deepDip ? 260 + Math.random() * 220 : 90 + Math.random() * 380
      element.animate([{ opacity: level }, { opacity: target }], {
        duration,
        easing: 'ease-in-out',
        fill: 'forwards',
      })
      level = target
      timer = window.setTimeout(step, duration + Math.random() * 420)
    }

    const update = () => {
      const shouldRun = onScreen && document.visibilityState === 'visible'
      if (shouldRun === running) return
      running = shouldRun
      if (running) step()
      else window.clearTimeout(timer)
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting)
      update()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      window.clearTimeout(timer)
    }
  }, [ref])
}

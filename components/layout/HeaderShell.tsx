'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'

import { getHeroTopBarVisible, subscribeHeroTopBar } from '@/lib/hero-visibility'

const REVEAL_ZONE = 48 // px from the top where the header is always visible
const HIDE_AFTER = 120 // px scrolled before the header may hide
const TOLERANCE = 6 // px of movement ignored, so small jitters don't toggle it

/**
 * The <header> element plus its behaviour:
 * - it slips away while the visitor scrolls down and returns on scroll up;
 * - once the page scrolls, it gets its raised surface;
 * - on the home page it steps aside (hidden and inert) while the hero's own
 *   top bar, which holds the same name and navigation, is on screen.
 * Scroll state lives in data attributes, so scrolling never re-renders React.
 */
export function HeaderShell({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const heroBarVisible = useSyncExternalStore(subscribeHeroTopBar, getHeroTopBarVisible, () => true)
  const suppressed = pathname === '/' && heroBarVisible

  useEffect(() => {
    const header = ref.current
    if (!header) return

    let lastY = Math.max(0, window.scrollY)
    let frame = 0

    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const delta = y - lastY

      header.dataset.scrolled = String(y > 8)

      if (y < REVEAL_ZONE) {
        header.dataset.hidden = 'false'
      } else if (delta > TOLERANCE && y > HIDE_AFTER) {
        header.dataset.hidden = 'true'
      } else if (delta < -TOLERANCE) {
        header.dataset.hidden = 'false'
      }

      if (Math.abs(delta) > TOLERANCE) lastY = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header
      ref={ref}
      className={className}
      data-hidden="false"
      data-scrolled="false"
      data-suppressed={suppressed ? 'true' : undefined}
      inert={suppressed}
      // Anchored during page transitions: the content changes, the header
      // doesn't. Named inline: CSS Modules would rename it.
      style={{ viewTransitionName: 'site-header' }}
    >
      {children}
    </header>
  )
}

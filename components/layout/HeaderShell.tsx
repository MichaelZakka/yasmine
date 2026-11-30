'use client'

import { useEffect, useRef, type ReactNode } from 'react'


/**
 * The <header> element plus its behaviour:
 * - it stays visible; once the page scrolls, it blurs what passes behind it;
 * Scroll state lives in data attributes, so scrolling never re-renders React.
 */
export function HeaderShell({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = ref.current
    if (!header) return

    let frame = 0

    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      header.dataset.scrolled = String(y > 8)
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
      data-scrolled="false"
      // Anchored during page transitions: the content changes, the header
      // doesn't. Named inline: CSS Modules would rename it.
      style={{ viewTransitionName: 'site-header' }}
    >
      {children}
    </header>
  )
}

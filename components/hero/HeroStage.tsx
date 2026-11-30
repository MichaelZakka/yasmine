'use client'

import { useEffect, useRef, type ReactNode } from 'react'

import type { CSSVars } from '@/lib/css'
import { setHeroTopBarVisible } from '@/lib/hero-visibility'

type HeroStageProps = {
  className?: string
  style?: CSSVars
  labelledBy: string
  children: ReactNode
}

/**
 * The hero's one behaviour, around server-rendered content: while the hero's
 * own top bar (name, tagline, navigation) is on screen, the site header,
 * which holds the same things, stays out of the way.
 */
export function HeroStage({ className, style, labelledBy, children }: HeroStageProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const topBar = ref.current?.querySelector('[data-hero-topbar]')
    if (!topBar) return
    const observer = new IntersectionObserver(([entry]) => {
      setHeroTopBarVisible(Boolean(entry?.isIntersecting))
    })
    observer.observe(topBar)
    return () => {
      observer.disconnect()
      setHeroTopBarVisible(true)
    }
  }, [])

  return (
    <section ref={ref} className={className} style={style} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}

'use client'

import { LazyMotion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

// The animation engine (~40 KB) loads in its own chunk after hydration, so it
// never delays the first paint. Components use the lightweight `m.*` elements.
const loadFeatures = () => import('./features').then((mod) => mod.default)

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {/* "user": when the visitor prefers reduced motion, Motion skips
          transform and layout animation and keeps only gentle fades. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

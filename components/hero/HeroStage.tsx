import type { ReactNode } from 'react'

import type { CSSVars } from '@/lib/css'

type HeroStageProps = {
  className?: string
  style?: CSSVars
  labelledBy: string
  children: ReactNode
}

/** The hero's section element. */
export function HeroStage({ className, style, labelledBy, children }: HeroStageProps) {
  return (
    <section className={className} style={style} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}

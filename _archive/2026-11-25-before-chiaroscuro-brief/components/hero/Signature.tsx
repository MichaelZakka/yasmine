'use client'

import { useRef, type PointerEvent } from 'react'

import { cn } from '@/lib/cn'

import styles from './Signature.module.css'

type SignatureProps = {
  /** Prepared SVG markup (see lib/assets.ts) */
  markup: string
  direction?: 'ltr' | 'rtl'
  className?: string
}

const REDRAW = { duration: 1100, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }

/**
 * The painter's signature, in russet like a red seal on a painting. It draws
 * itself like wet ink, and redraws when the cursor passes over it.
 */
export function Signature({ markup, direction = 'ltr', className }: SignatureProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const redraw = (event: PointerEvent<HTMLSpanElement>) => {
    const root = ref.current
    if (!root || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    root.querySelectorAll<SVGGeometryElement>('[pathLength]').forEach((shape, index) => {
      shape.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        ...REDRAW,
        delay: index * 90,
      })
    })
    root.querySelector('svg')?.animate(
      [
        { clipPath: direction === 'rtl' ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0 0 0)' },
      ],
      REDRAW,
    )
  }

  return (
    <span
      ref={ref}
      className={cn(styles.signature, className)}
      data-direction={direction}
      aria-hidden="true"
      onPointerEnter={redraw}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}

'use client'

import { useEffect, useRef } from 'react'

import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'

import styles from './RevealText.module.css'

/** 'Selected *work*' → ['Selected ', <em>work</em>] */
function renderEmphasis(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) =>
    part.length > 2 && part.startsWith('*') && part.endsWith('*') ? (
      <em key={index}>{part.slice(1, -1)}</em>
    ) : (
      part
    ),
  )
}

type RevealTextProps = {
  /** Wrap words in *asterisks* for italics */
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  id?: string
  /** 'load': fades in from first paint (CSS only, for headings at the top of
   *  a page) · 'view': fades in when scrolled into view */
  trigger?: 'load' | 'view'
  /** ms before the fade starts */
  delay?: number
}

/**
 * Text that fades in once, quietly. Without JavaScript, or with reduced
 * motion, it is simply there.
 */
export function RevealText({ text, as = 'h2', className, id, trigger = 'view', delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  // The element type varies; typing it as an h2 keeps the ref simple.
  const Tag = as as 'h2'

  useEffect(() => {
    const element = ref.current
    if (trigger !== 'view' || !element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        element.dataset.revealed = 'true'
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.2 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [trigger])

  const style: CSSVars = { '--reveal-delay': `${delay}ms` }

  return (
    <Tag ref={ref} id={id} className={cn(styles.reveal, className)} data-trigger={trigger} style={style}>
      {renderEmphasis(text)}
    </Tag>
  )
}

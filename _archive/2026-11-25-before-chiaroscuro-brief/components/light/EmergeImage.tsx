'use client'

import Image, { type ImageProps } from 'next/image'
import { useEffect, useRef } from 'react'

import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'
import type { FocalPoint } from '@/lib/types'

import styles from './EmergeImage.module.css'

type EmergeImageProps = ImageProps & {
  /** The image's most important point, in percent: kept in view when cropped. */
  focalPoint: FocalPoint
  /** 'view': fade in when scrolled into view · 'load': fade in right away (after `delay`) */
  trigger?: 'view' | 'load'
  /** ms before a 'load' fade starts */
  delay?: number
  /** ms the fade takes */
  duration?: number
  /** Class for the wrapping frame (size and position it there) */
  frameClassName?: string
}

/**
 * An artwork that fades in quietly: on load, or when it scrolls into view.
 * Without JavaScript, or with reduced motion, it is simply there.
 */
export function EmergeImage({
  focalPoint,
  trigger = 'view',
  delay = 0,
  duration = 500,
  frameClassName,
  className,
  alt,
  ...image
}: EmergeImageProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = ref.current
    if (trigger !== 'view' || !frame) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          frame.dataset.state = 'revealed'
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
    )
    observer.observe(frame)
    return () => observer.disconnect()
  }, [trigger])

  const style: CSSVars = {
    '--fx': `${focalPoint.x}%`,
    '--fy': `${focalPoint.y}%`,
    '--emerge-delay': `${delay}ms`,
    '--emerge-duration': `${duration}ms`,
  }

  return (
    <div
      ref={ref}
      className={cn(styles.frame, frameClassName)}
      data-emerge=""
      data-trigger={trigger}
      data-state="veiled"
      style={style}
    >
      <Image alt={alt} className={cn(styles.image, className)} {...image} />
    </div>
  )
}

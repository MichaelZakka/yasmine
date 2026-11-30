import Image from 'next/image'

import { artworkImageSize } from '@/lib/artworks'
import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'
import type { FocalPoint } from '@/lib/types'

import styles from './ArtworkImage.module.css'

/*
 * Shown while an image loads: a tiny, soft dark field (oxblood fading to
 * void), so a work never flashes in from a blank box. An inline SVG, so it
 * costs no request. Colours from styles/tokens.css.
 */
const DARK_PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='8' height='10'><defs><radialGradient id='g' cx='50%' cy='15%' r='95%'><stop offset='0' stop-color='#26110f'/><stop offset='1' stop-color='#050403'/></radialGradient></defs><rect width='8' height='10' fill='url(#g)'/></svg>",
)}` as const

type ArtworkImageProps = {
  /** Path inside /public */
  src: string
  alt: string
  sizes: string
  /** 'hairline': a thin 1px frame · 'none': for self portraits */
  frame?: 'hairline' | 'none'
  /** Self portraits: the edges melt into the dark around the focal point */
  melt?: boolean
  focalPoint?: FocalPoint
  /** 'eager' only for an image on the first screen */
  loading?: 'lazy' | 'eager'
  /** Rests in the dark; comes into the light when its link is hovered or
   *  focused (devices with a mouse only; touch screens show it lit) */
  dim?: boolean
  className?: string
}

/**
 * An artwork at its own proportions, optimised and lazy-loaded by Next.
 * While the file is not yet in /public, a labelled empty frame holds its
 * place. Server component: the image size comes from the file, measured at
 * build time (lib/artworks.ts).
 */
export function ArtworkImage({
  src,
  alt,
  sizes,
  frame = 'hairline',
  melt = false,
  focalPoint,
  loading = 'lazy',
  dim = false,
  className,
}: ArtworkImageProps) {
  const size = artworkImageSize(src)

  if (!size) {
    return (
      <div className={cn(styles.art, styles.missing, className)} role="img" aria-label={alt}>
        <span className="caption" aria-hidden="true">
          Image to come: {src}
        </span>
      </div>
    )
  }

  const style: CSSVars | undefined =
    melt && focalPoint ? { '--melt-x': `${focalPoint.x}%`, '--melt-y': `${focalPoint.y + 8}%` } : undefined

  return (
    <div
      className={cn(
        styles.art,
        frame === 'hairline' && styles.hairline,
        melt && styles.melt,
        dim && styles.dim,
        className,
      )}
      style={style}
    >
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        sizes={sizes}
        loading={loading}
        placeholder={DARK_PLACEHOLDER}
        className={styles.image}
      />
    </div>
  )
}

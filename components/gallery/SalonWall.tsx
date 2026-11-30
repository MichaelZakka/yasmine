import Link from 'next/link'

import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { Spotlight } from '@/components/light/Spotlight'
import { artworkHref, artworkImageSize } from '@/lib/artworks'
import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'
import { hangSalon, SALON_LAYOUTS, salonSizes, threadSalon } from '@/lib/salon'
import type { Artwork } from '@/lib/types'

import styles from './SalonWall.module.css'

type SalonWallProps = {
  artworks: Artwork[]
  className?: string
}

/**
 * Works hung close together at different sizes, like a 17th-century gallery
 * wall. Self portraits hang without a frame under their own light; every
 * other work gets a thin hairline frame and no light. Hover or focus brings
 * a work's title into the light; the work itself stays still.
 *
 * The arrangement is worked out at build time (lib/salon.ts) and switched by
 * container queries, so the wall needs no JavaScript.
 */
export function SalonWall({ artworks, className }: SalonWallProps) {
  const entries = artworks.map((artwork) => {
    const size = artworkImageSize(artwork.image)
    return {
      ratio: size ? size.width / size.height : 4 / 5,
      hang: artwork.hang,
      title: artwork.title,
      keepSize: artwork.selfPortrait,
    }
  })
  const placements = hangSalon(entries)
  const threads = threadSalon(entries, placements)

  const gridStyle: CSSVars = {}
  SALON_LAYOUTS.forEach((layout, index) => {
    gridStyle[`--cols${index}`] = layout.columns
    gridStyle[`--gap${index}`] = layout.gap
    gridStyle[`--rpc${index}`] = layout.rowsPerColumn
  })

  return (
    <div className={cn(styles.wall, className)}>
      {/* The red thread, stitched from work to work behind them: one per
          layout, the matching one shown by container queries */}
      {threads.map((thread, layout) => (
        <svg
          key={layout}
          className={styles.thread}
          data-layout={layout}
          viewBox={`0 0 ${thread.width.toFixed(3)} ${thread.height.toFixed(3)}`}
          preserveAspectRatio="xMinYMin meet"
          aria-hidden="true"
          focusable="false"
        >
          <path d={thread.d} />
        </svg>
      ))}
      <ul role="list" className={styles.grid} style={gridStyle}>
        {artworks.map((artwork, index) => {
          const own = placements.flatMap((layout) => layout[index] ?? [])
          const itemStyle: CSSVars = {}
          own.forEach((placement, layout) => {
            itemStyle[`--x${layout}`] = placement.column
            itemStyle[`--y${layout}`] = placement.row
            itemStyle[`--w${layout}`] = placement.columnSpan
            itemStyle[`--h${layout}`] = placement.rowSpan
          })

          return (
            <li key={artwork.slug} className={styles.item} style={itemStyle}>
              <SalonWork artwork={artwork} sizes={salonSizes(own)} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function SalonWork({ artwork, sizes }: { artwork: Artwork; sizes: string }) {
  const image = (
    <ArtworkImage
      src={artwork.image}
      alt={artwork.alt}
      sizes={sizes}
      frame={artwork.selfPortrait ? 'none' : 'hairline'}
      melt={artwork.selfPortrait}
      focalPoint={artwork.focalPoint}
      dim
    />
  )

  return (
    <Link href={artworkHref(artwork)} className={styles.work} data-portrait={artwork.selfPortrait || undefined}>
      <figure>
        {artwork.selfPortrait ? (
          <Spotlight reveal="view" className={styles.portraitLight}>
            {image}
          </Spotlight>
        ) : (
          image
        )}
        <figcaption className={styles.caption}>
          <span className={styles.clamp}>
            <span className={styles.title}>{artwork.title}</span>
          </span>
        </figcaption>
      </figure>
    </Link>
  )
}

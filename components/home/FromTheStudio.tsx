import Link from 'next/link'

import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { LitText } from '@/components/light/LitText'
import { Container } from '@/components/ui/Container'
import { home, pages } from '@/content/pages'
import { artworkHref, findArtwork } from '@/lib/artworks'
import type { Discipline } from '@/lib/types'

import styles from './FromTheStudio.module.css'

const WALL_NAMES: Record<Discipline, string> = {
  painting: pages.paintings.title,
  stitch: pages.stitch.title,
  digital: pages.digital.title,
}

/**
 * One work told in full (the old "case study"): a large image resting in the
 * dark, its lit title, a short text and its details.
 *
 *   From the studio
 *   ┌───────────────────────────┐   Stitch work 3
 *   │                           │   A few sentences about the work…
 *   │          image            │   Wall      Stitch
 *   │                           │   Medium    Silk thread on linen
 *   └───────────────────────────┘   Size      25 × 25 cm
 *                                   Year      2025
 *                                   See the work and its process
 */
export function FromTheStudio() {
  const artwork = findArtwork(home.studio.slug)
  if (!artwork) return null

  const facts = [
    ['Wall', WALL_NAMES[artwork.discipline]],
    ['Medium', artwork.medium],
    ['Size', artwork.dimensions],
    ['Year', String(artwork.year)],
  ] as const

  return (
    <Container as="section" className={styles.section} aria-labelledby="studio-title">
      <h2 id="studio-title" className="heading">
        {home.studio.title}
      </h2>

      <div className={styles.layout}>
        <Link href={artworkHref(artwork)} className={styles.imageLink} tabIndex={-1} aria-hidden="true">
          <ArtworkImage
            src={artwork.image}
            alt=""
            sizes="(min-width: 64rem) 55vw, 92vw"
            frame={artwork.selfPortrait ? 'none' : 'hairline'}
            melt={artwork.selfPortrait}
            focalPoint={artwork.focalPoint}
            dim
          />
        </Link>

        <div className={styles.text}>
          <LitText as="h3" reveal="view" className={styles.title}>
            {artwork.title}
          </LitText>
          {artwork.description.split(/\n\s*\n/).map((paragraph) => (
            <p key={paragraph} className={styles.description}>
              {paragraph}
            </p>
          ))}

          <dl className={styles.facts}>
            {facts.map(([term, value]) => (
              <div key={term} className={styles.fact}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <Link href={artworkHref(artwork)} className={styles.more}>
            {home.studio.linkLabel}
          </Link>
        </div>
      </div>
    </Container>
  )
}

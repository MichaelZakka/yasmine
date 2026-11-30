import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { RevealText } from '@/components/motion/RevealText'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { featuredArtworks } from '@/content/artworks'
import { categories } from '@/content/categories'
import { home } from '@/content/pages'
import { cn } from '@/lib/cn'

import styles from './SelectedWorks.module.css'

const categoryLabel = (slug: string) => categories.find((category) => category.slug === slug)?.label ?? ''

/** The home page's grid of featured works, each with a museum-style label. */
export function SelectedWorks() {
  const { selectedWorks } = home
  if (featuredArtworks.length === 0) return null

  return (
    <Container as="section" className={styles.section} aria-labelledby="selected-works-title">
      <div className={styles.head}>
        <div>
          <p className="label">{selectedWorks.eyebrow}</p>
          <RevealText id="selected-works-title" text={selectedWorks.title} className={cn('display-2', styles.title)} />
        </div>
        <ButtonLink href="/work" variant="text" icon="arrow" className={styles.headLink}>
          {selectedWorks.linkLabel}
        </ButtonLink>
      </div>

      <ul role="list" className={styles.grid}>
        {featuredArtworks.map((artwork) => (
          <li key={artwork.slug}>
            <figure className={styles.work}>
              <ArtworkImage
                src={artwork.image}
                alt={artwork.alt}
                focalPoint={artwork.focalPoint}
                sizes="(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
              <figcaption className={styles.caption}>
                <p className={styles.workTitle}>
                  <em>{artwork.title}</em>, <span className="nums">{artwork.year}</span>
                </p>
                <p className="caption">
                  {artwork.medium} · {artwork.dimensions}
                </p>
                <p className={cn('label', styles.category)}>{categoryLabel(artwork.category)}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Container>
  )
}

import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { amiri } from '@/components/hero/fonts'
import { RevealText } from '@/components/motion/RevealText'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { home } from '@/content/pages'
import { cn } from '@/lib/cn'

import styles from './Intro.module.css'

/**
 * The introduction under the hero, set like a gallery wall: a framed image
 * with its museum label, and the wall text in English and Arabic side by side.
 */
export function Intro() {
  const image = home.introImage

  return (
    <Container as="section" className={styles.intro} aria-label="Introduction">
      <figure className={styles.artwork}>
        <div className={styles.frame}>
          <ArtworkImage
            src={image.src}
            alt={image.alt}
            focalPoint={image.focalPoint}
            sizes="(max-width: 1023px) 80vw, 34vw"
          />
        </div>
        <figcaption className={styles.label}>
          <p className={styles.labelTitle}>
            <em>{image.title}</em>, <span className="nums">{image.year}</span>
          </p>
          <p className="caption">{image.medium}</p>
        </figcaption>
      </figure>

      <div className={styles.wall}>
        <div className={styles.texts}>
          <div className={styles.english} lang="en">
            <RevealText as="p" text={home.intro} />
          </div>
          <div className={cn(styles.arabic, amiri.className)} lang="ar" dir="rtl">
            <RevealText as="p" text={home.introArabic} delay={120} />
          </div>
        </div>
        <ButtonLink href="/about" variant="text" icon="arrow">
          {home.introLinkLabel}
        </ButtonLink>
      </div>
    </Container>
  )
}

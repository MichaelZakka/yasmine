import Link from 'next/link'

import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { LitText } from '@/components/light/LitText'
import { Spotlight } from '@/components/light/Spotlight'
import { home } from '@/content/pages'
import { artworkCaption, artworkHref } from '@/lib/artworks'
import type { Artwork } from '@/lib/types'

import styles from './LeadPortrait.module.css'

/**
 * The story, beside the first self portrait.
 *
 *   ┌──────────────┐
 *   │ ┌──────────┐ │     My story
 *   │ │ portrait │ │     English, a few sentences…
 *   │ │          │ │     ─────────────────────────
 *   │ └──────────┘ │                         حكايتي
 *   └──────────────┘          …النص العربي، بضع جمل
 *   Self portrait 1      Read my story
 *   Oil on linen · …
 *
 * The portrait hangs in a simple frame under its own lamp and comes up from
 * near-dark once, as it scrolls into view. Phones: portrait, then story.
 */
export function LeadPortrait({ artwork }: { artwork: Artwork }) {
  const { story } = home

  return (
    <section className={styles.section} aria-labelledby="story-title">
      <figure className={styles.portrait}>
        <Link href={artworkHref(artwork)} className={styles.link}>
          <Spotlight reveal="view" className={styles.light}>
            <div className={styles.frame}>
              <ArtworkImage
                src={artwork.image}
                alt={artwork.alt}
                sizes="(min-width: 64rem) 34vw, (min-width: 40rem) 60vw, 84vw"
                dim
                className={styles.image}
              />
            </div>
          </Spotlight>
        </Link>
        <figcaption className={styles.label}>
          <LitText reveal="view" className={styles.title}>
            {artwork.title}
          </LitText>
          <span className={styles.caption}>{artworkCaption(artwork)}</span>
        </figcaption>
      </figure>

      <div className={styles.story}>
        <div className={styles.english} lang="en">
          <h2 id="story-title" className="heading">
            {story.title}
          </h2>
          {story.english.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.arabic} lang="ar" dir="rtl">
          <h3 className={styles.arabicTitle}>{story.titleArabic}</h3>
          {story.arabic.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <Link href="/about" className={styles.more}>
          {story.linkLabel}
        </Link>
      </div>
    </section>
  )
}

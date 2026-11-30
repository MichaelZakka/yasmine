import type { Route } from 'next'
import Link from 'next/link'

import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { Container } from '@/components/ui/Container'
import { home, pages } from '@/content/pages'
import { artworksIn } from '@/lib/artworks'
import type { Discipline } from '@/lib/types'

import styles from './Walls.module.css'

const WALLS: { discipline: Discipline; href: Route; copy: { title: string; intro: string } }[] = [
  { discipline: 'painting', href: '/paintings', copy: pages.paintings },
  { discipline: 'stitch', href: '/stitch', copy: pages.stitch },
  { discipline: 'digital', href: '/digital', copy: pages.digital },
]

/**
 * The three walls, one row each: the name, a line about it and one of its
 * works, resting in the dark. Hovering a row brings its name and its work
 * into the light.
 *
 *   Paintings     Self portraits and studies in oil.          [ ▓ ]
 *   ─────────────────────────────────────────────────────────────────
 *   Stitch        Embroidery in thread on linen…               [ ▓ ]
 */
export function Walls() {
  return (
    <Container as="section" className={styles.section} aria-labelledby="walls-title">
      <h2 id="walls-title" className="heading">
        {home.walls.title}
      </h2>
      <ul role="list" className={styles.list}>
        {WALLS.map(({ discipline, href, copy }) => {
          const sample = artworksIn(discipline)[0]
          const count = artworksIn(discipline).length
          return (
            <li key={discipline}>
              <Link href={href} className={styles.row}>
                <span className={styles.name}>{copy.title}</span>
                <span className={styles.text}>
                  {copy.intro}
                  <span className={styles.count}>
                    {count} {count === 1 ? 'work' : 'works'}
                  </span>
                </span>
                {sample ? (
                  <ArtworkImage
                    src={sample.image}
                    alt=""
                    sizes="12rem"
                    frame={sample.selfPortrait ? 'none' : 'hairline'}
                    dim
                    className={styles.sample}
                  />
                ) : null}
              </Link>
            </li>
          )
        })}
      </ul>
    </Container>
  )
}

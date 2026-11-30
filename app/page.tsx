import { SalonWall } from '@/components/gallery/SalonWall'
import { Hero } from '@/components/hero/Hero'
import { Commissions } from '@/components/home/Commissions'
import { FromTheStudio } from '@/components/home/FromTheStudio'
import { LeadPortrait } from '@/components/home/LeadPortrait'
import { Walls } from '@/components/home/Walls'
import { Container } from '@/components/ui/Container'
import { home } from '@/content/pages'
import { homeSelection } from '@/lib/artworks'
import { cn } from '@/lib/cn'

import styles from './page.module.css'

/*
 * A walk through a dark gallery:
 *   the name under the lamp → the story, beside the first self portrait →
 *   a salon wall of selected works → the three walls → one work told in
 *   full → commissions.
 */
export default function HomePage() {
  const { lead, wall } = homeSelection()

  return (
    <>
      <Hero />

      {lead ? <LeadPortrait artwork={lead} /> : null}

      {wall.length > 0 ? (
        <section className={styles.works} aria-labelledby="works-title">
          <Container>
            <h2 id="works-title" className={cn('heading', styles.worksTitle)}>
              {home.selectedWorksTitle}
            </h2>
            <SalonWall artworks={wall} />
          </Container>
        </section>
      ) : null}

      <Walls />

      <FromTheStudio />

      <Commissions />
    </>
  )
}

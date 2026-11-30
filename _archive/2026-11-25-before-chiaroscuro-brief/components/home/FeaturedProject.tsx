import { ArtworkImage } from '@/components/artwork/ArtworkImage'
import { RevealText } from '@/components/motion/RevealText'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { categories } from '@/content/categories'
import { home } from '@/content/pages'
import { featuredProject } from '@/content/projects'
import { cn } from '@/lib/cn'

import styles from './FeaturedProject.module.css'

/** The home page's teaser for one case study: cover, summary and key facts. */
export function FeaturedProject() {
  const project = featuredProject
  if (!project) return null
  const discipline = categories.find((category) => category.slug === project.discipline)?.label

  return (
    <Container as="section" className={styles.section} aria-labelledby="featured-project-title">
      <div className={styles.layout}>
        <ArtworkImage
          src={project.cover.src}
          alt={project.cover.alt}
          focalPoint={project.cover.focalPoint}
          ratio="4 / 3"
          placeholderRatio="4 / 3"
          sizes="(max-width: 1023px) 100vw, 58vw"
          className={styles.cover}
        />

        <div className={styles.text}>
          <p className="label">{home.featuredProject.eyebrow}</p>
          <RevealText id="featured-project-title" text={project.title} className={cn('display-2', styles.title)} />
          <p className={styles.summary}>{project.summary}</p>

          <dl className={styles.facts}>
            {discipline ? (
              <div>
                <dt className="label">Discipline</dt>
                <dd>{discipline}</dd>
              </div>
            ) : null}
            <div>
              <dt className="label">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="label">Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt className="label">Year</dt>
              <dd className="nums">{project.year}</dd>
            </div>
          </dl>

          <ButtonLink href="/projects" variant="text" icon="arrow">
            {home.featuredProject.linkLabel}
          </ButtonLink>
        </div>
      </div>
    </Container>
  )
}

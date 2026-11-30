import type { Metadata } from 'next'

import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge'
import { ButtonAnchor } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'
import { site } from '@/content/site'

import styles from './page.module.css'

const copy = pages.contact

export const metadata: Metadata = {
  title: 'Contact',
  description: copy.description,
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro}>
        <div className={styles.direct}>
          <AvailabilityBadge status={site.availability.status} label={site.availability.label} />
          <p className={styles.detail}>{site.availability.detail}</p>
          <ButtonAnchor href={`mailto:${site.email}`} icon="mail" size="lg">
            {site.email}
          </ButtonAnchor>
        </div>
      </PageHeader>
      <Container>
        <PhaseNote>A simple form: name, email and message.</PhaseNote>
      </Container>
    </>
  )
}

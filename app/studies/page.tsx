import type { Metadata } from 'next'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'

const copy = pages.studies

export const metadata: Metadata = {
  title: 'Studies',
  description: copy.description,
  alternates: { canonical: '/studies' },
}

export default function StudiesPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>
          A looser, sketchbook-style layout for figure drawing, anatomy, master copies,
          underpaintings and plein-air studies.
        </PhaseNote>
      </Container>
    </>
  )
}

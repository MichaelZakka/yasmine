import type { Metadata } from 'next'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'

const copy = pages.exhibitions

export const metadata: Metadata = {
  title: 'Exhibitions',
  description: copy.description,
  alternates: { canonical: '/exhibitions' },
}

export default function ExhibitionsPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>
          A visual list of exhibitions with installation photographs, venue, city and dates.
        </PhaseNote>
      </Container>
    </>
  )
}

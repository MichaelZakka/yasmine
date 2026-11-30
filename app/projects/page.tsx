import type { Metadata } from 'next'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'

const copy = pages.projects

export const metadata: Metadata = {
  title: 'Projects',
  description: copy.description,
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>
          Case studies written in MDX: brief, research, sketches, iterations, final result and
          outcome.
        </PhaseNote>
      </Container>
    </>
  )
}

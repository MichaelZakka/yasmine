import type { Metadata } from 'next'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'

const copy = pages.cv

export const metadata: Metadata = {
  title: 'CV',
  description: copy.description,
  alternates: { canonical: '/cv' },
}

export default function CvPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>
          Education, exhibitions, awards &amp; scholarships, residencies, publications and teaching,
          with downloads for the academic CV, short resume and PDF portfolio, plus a print
          stylesheet.
        </PhaseNote>
      </Container>
    </>
  )
}

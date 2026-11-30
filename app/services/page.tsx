import type { Metadata } from 'next'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'

const copy = pages.services

export const metadata: Metadata = {
  title: 'Services',
  description: copy.description,
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>
          Services, the commission process as numbered steps, turnaround times, optional
          &ldquo;starting from&rdquo; prices and testimonials.
        </PhaseNote>
      </Container>
    </>
  )
}

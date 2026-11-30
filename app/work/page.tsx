import type { Metadata } from 'next'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { pages } from '@/content/pages'

const copy = pages.work

export const metadata: Metadata = {
  title: 'Work',
  description: copy.description,
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>
          The filterable masonry gallery with museum labels, animated layout transitions and the
          lightbox (zoom, detail shots, keyboard and swipe navigation).
        </PhaseNote>
      </Container>
    </>
  )
}

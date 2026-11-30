import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhaseNote } from '@/components/ui/PhaseNote'
import type { PageCopy } from '@/lib/types'

/**
 * TEMPORARY: the Paintings, Stitch and Digital walls, until the gallery
 * pages are built in the next step (each will be a salon wall).
 */
export function WallPage({ copy }: { copy: PageCopy }) {
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} />
      <Container>
        <PhaseNote>A salon wall of every work in this discipline.</PhaseNote>
      </Container>
    </>
  )
}

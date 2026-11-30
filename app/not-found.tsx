import type { Metadata } from 'next'

import { ButtonLink } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

// Built only from shared components: Next preloads the not-found boundary's
// styles on every page, so it must not bring a stylesheet of its own.
export default function NotFound() {
  return (
    <PageHeader
      title="Nothing hangs here"
      intro="This page has moved to another wall, or never existed. The paintings are a good place to start."
      actions={
        <>
          <ButtonLink href="/paintings">See the paintings</ButtonLink>
          <ButtonLink href="/" variant="text">
            Go to the home page
          </ButtonLink>
        </>
      }
    />
  )
}

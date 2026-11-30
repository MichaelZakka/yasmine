import type { Metadata } from 'next'

import { WallPage } from '@/components/gallery/WallPage'
import { pages } from '@/content/pages'

const copy = pages.digital

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: '/digital' },
}

export default function DigitalPage() {
  return <WallPage copy={copy} />
}

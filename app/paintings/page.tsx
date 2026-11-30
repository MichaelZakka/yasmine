import type { Metadata } from 'next'

import { WallPage } from '@/components/gallery/WallPage'
import { pages } from '@/content/pages'

const copy = pages.paintings

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: '/paintings' },
}

export default function PaintingsPage() {
  return <WallPage copy={copy} />
}

import type { Metadata } from 'next'

import { WallPage } from '@/components/gallery/WallPage'
import { pages } from '@/content/pages'

const copy = pages.stitch

export const metadata: Metadata = {
  title: copy.title,
  description: copy.description,
  alternates: { canonical: '/stitch' },
}

export default function StitchPage() {
  return <WallPage copy={copy} />
}

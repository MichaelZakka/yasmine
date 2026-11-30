import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { LitText } from '@/components/light/LitText'
import { Container } from '@/components/ui/Container'
import { PhaseNote } from '@/components/ui/PhaseNote'
import { allArtworks, artworkCaption, findArtwork } from '@/lib/artworks'

import styles from './page.module.css'

export function generateStaticParams() {
  return allArtworks.map((artwork) => ({ slug: artwork.slug }))
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const artwork = findArtwork(slug)
  if (!artwork) return {}
  return {
    title: artwork.title,
    description: artworkCaption(artwork),
    alternates: { canonical: `/work/${artwork.slug}` },
  }
}

/** TEMPORARY: a work's own page, until it is built in the next step. */
export default function WorkDetailPage({ params }: PageProps<'/work/[slug]'>) {
  return (
    <Container as="article" className={styles.page}>
      {/* The URL is read inside Suspense, so the page's shell stays shared
          and navigation to it is instant */}
      <Suspense fallback={null}>
        <WorkDetail params={params} />
      </Suspense>
    </Container>
  )
}

async function WorkDetail({ params }: Pick<PageProps<'/work/[slug]'>, 'params'>) {
  const { slug } = await params
  const artwork = findArtwork(slug)
  if (!artwork) notFound()

  return (
    <>
      <LitText as="h1" reveal="view" className={styles.title}>
        {artwork.title}
      </LitText>
      <p className="caption">{artworkCaption(artwork)}</p>
      <PhaseNote>
        A large image of the work, its lit title and caption, a short text and, only here, its
        sketches and work in progress.
      </PhaseNote>
    </>
  )
}

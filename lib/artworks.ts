import type { Route } from 'next'

import { artworks } from '@/content/artworks'
import { getImageSize } from '@/lib/assets'
import type { ImageSize } from '@/lib/image-size'
import type { Artwork, Discipline } from '@/lib/types'

/*
 * Server only: reads image files from /public.
 */

const byOrder = (a: Artwork, b: Artwork) => a.order - b.order

/** Every work, in order */
export const allArtworks: Artwork[] = [...artworks].sort(byOrder)

// Every artwork image is measured once, when this module loads (and again
// whenever content/artworks.ts changes). Reading files mid-render trips
// Next's prerender checks.
const IMAGE_SIZES = new Map<string, ImageSize | null>(
  allArtworks
    .flatMap((artwork) => [artwork.image, ...artwork.process.map((image) => image.src)])
    .map((src) => [src, getImageSize(src)]),
)

/** Pixel size of an artwork image, or null while the file is missing */
export function artworkImageSize(src: string): ImageSize | null {
  return IMAGE_SIZES.get(src) ?? null
}

/** The works on one wall: Paintings, Stitch or Digital */
export function artworksIn(discipline: Discipline): Artwork[] {
  return allArtworks.filter((artwork) => artwork.discipline === discipline)
}

export function findArtwork(slug: string): Artwork | undefined {
  return allArtworks.find((artwork) => artwork.slug === slug)
}

/** The work's own page */
export function artworkHref(artwork: Pick<Artwork, 'slug'>): Route {
  return `/work/${artwork.slug}` as Route
}

/** 'Oil on linen · 60 × 80 cm · 2026' */
export function artworkCaption(artwork: Pick<Artwork, 'medium' | 'dimensions' | 'year'>): string {
  return [artwork.medium, artwork.dimensions, String(artwork.year)].filter(Boolean).join(' · ')
}

/**
 * The home page: the first featured self portrait opens the page on its
 * own, and the rest of the featured works hang on the salon wall below it.
 */
export function homeSelection(): { lead: Artwork | undefined; wall: Artwork[] } {
  const featured = allArtworks.filter((artwork) => artwork.featured)
  const lead = featured.find((artwork) => artwork.selfPortrait)
  return { lead, wall: featured.filter((artwork) => artwork !== lead) }
}

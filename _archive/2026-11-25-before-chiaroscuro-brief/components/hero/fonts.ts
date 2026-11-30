import { Amiri } from 'next/font/google'

/** Naskh face for Arabic text: the hero's calligraphic word (until an SVG is
 *  provided) and the Arabic introduction. Not preloaded: neither is needed
 *  for the first paint. */
export const amiri = Amiri({
  subsets: ['arabic'],
  weight: '400',
  display: 'swap',
  preload: false,
})

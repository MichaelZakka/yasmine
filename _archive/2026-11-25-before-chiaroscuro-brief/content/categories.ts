import type { Category } from '@/lib/types'

/*
 * The disciplines. They appear as a strip on the home page and as the
 * filters on the Work page. Edit the labels and one-line descriptions freely.
 */
export const categories: Category[] = [
  {
    slug: 'fine-art',
    label: 'Classical & Fine Art',
    description: 'Oil portraits and figure painting from life.',
    href: '/work?category=fine-art',
  },
  {
    slug: 'graphic-design',
    label: 'Graphic Design',
    description: 'Identities, posters and editorial work.',
    href: '/work?category=graphic-design',
  },
  {
    slug: 'visual-development',
    label: 'Visual Development',
    description: 'Worlds, characters and keyframes for film and games.',
    href: '/work?category=visual-development',
  },
  {
    slug: 'illustration',
    label: 'Illustration',
    description: 'Books, editorial and commissioned pieces.',
    href: '/work?category=illustration',
  },
  {
    slug: 'studies',
    label: 'Studies',
    description: 'Sketchbooks, master copies and plein air.',
    href: '/studies',
  },
]

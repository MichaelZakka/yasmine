import type { Project } from '@/lib/types'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROJECTS (case studies)
 *
 *  A short summary of each case study. The home page features the first
 *  project with `featured: true` (lowest `order` first). Put the cover image
 *  in public/projects/; until the file exists, an empty frame is shown.
 *
 *  Everything below is PLACEHOLDER content: replace it with your own project.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const projects: Project[] = [
  {
    slug: 'the-orchard-keeper',
    title: 'The Orchard Keeper',
    summary:
      'Visual development for a short animated film: a walled orchard, its keeper and the lantern-lit night she guards it through.',
    year: 2024,
    discipline: 'visual-development',
    client: 'Self-initiated',
    role: 'Visual development, colour keys',
    tools: ['Photoshop', 'Blender', 'Gouache'],
    cover: {
      src: '/projects/the-orchard-keeper-cover.jpg',
      alt: 'Colour keys for The Orchard Keeper laid out in a grid, moving from dusk to night.',
      focalPoint: { x: 50, y: 50 },
    },
    featured: true,
    order: 1,
  },
]

/** The case study featured on the home page, if any. */
export const featuredProject = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order)[0]

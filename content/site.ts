import type { SiteConfig } from '@/lib/types'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE SETTINGS
 *
 *  Edit the text between the quotes. Lines marked PLACEHOLDER are sample
 *  content: replace them with your own. Save the file and the site updates.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site: SiteConfig = {
  name: 'Yasmine Al Masry',

  // PLACEHOLDER
  role: 'Painter, embroiderer and designer',

  // PLACEHOLDER: about 150 characters, used by Google and link previews.
  description:
    'Yasmine Al Masry paints self portraits in oil, makes stitch work in thread on linen and designs for the screen. Damascus, Syria.',

  email: 'yasminealmasry@gmail.com',
  location: 'Damascus, Syria',

  availability: {
    // 'open' | 'limited' | 'closed'
    status: 'open',
    label: 'Commissions open',
    // PLACEHOLDER
    detail: 'Taking portrait, stitch and design commissions for 2027.',
  },

  // Add, remove or reorder freely. Platforms: instagram, behance, artstation,
  // linkedin.
  socials: [
    // PLACEHOLDER URLs: paste the address of each of your profiles.
    { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { platform: 'behance', label: 'Behance', url: 'https://www.behance.net/' },
    { platform: 'artstation', label: 'ArtStation', url: 'https://www.artstation.com/' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
  ],

  // ── The home page's first screen ────────────────────────────────────────
  hero: {
    // PLACEHOLDER: two short lines beside your name.
    tagline: ['Painter, embroiderer', 'and designer'],
    // The large word across the bottom (shown in capitals).
    word: 'Portfolio',
    // The Arabic word above it. Until /public/brand/word-ar.svg exists (your
    // own Thuluth lettering), the text below is set in the Amiri typeface as
    // a PLACEHOLDER, with its long stroke (kashida) drawn before the last
    // letter. 'ـ' is a short joining stroke.
    arabic: {
      text: 'بـورتفـوليو',
      svg: '/brand/word-ar.svg',
      kashidaLength: 46,
    },
    // Your signature, bottom right: shown once /public/brand/signature.svg
    // exists.
    signature: { svg: '/brand/signature.svg' },
    showYear: true,
  },
}

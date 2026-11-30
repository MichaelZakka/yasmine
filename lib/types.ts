/**
 * The content model. Every file in /content is checked against these types,
 * so a missing field or a typo shows up as an error before the site is built.
 *
 * Tip: in VS Code, hover over a field name in a /content file to read its
 * description from here.
 */
import type { Route } from 'next'

/* ────────────────────────────────────────────────────────────────────────── */
/*  Shared                                                                    */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * The most important point of an image, in percent from its top-left corner.
 * `{ x: 50, y: 30 }` = horizontally centred, 30% down (e.g. a face).
 * Used when an image has to be cropped.
 */
export type FocalPoint = {
  /** 0 = left edge, 100 = right edge */
  x: number
  /** 0 = top edge, 100 = bottom edge */
  y: number
}

/** An extra image: a sketch, a work-in-progress shot, a process photo. */
export type ImageAsset = {
  /** Path inside /public, e.g. '/artworks/self-portrait-1-sketch.jpg' */
  src: string
  /** Describe what the image shows, for people using screen readers. */
  alt: string
  /** Optional short caption shown under the image. */
  caption?: string
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Site settings                                                             */
/* ────────────────────────────────────────────────────────────────────────── */

export type SocialPlatform = 'instagram' | 'behance' | 'artstation' | 'linkedin'

export type SocialLink = {
  platform: SocialPlatform
  /** Text shown for the link, e.g. 'Instagram' */
  label: string
  /** Full profile address, starting with https:// */
  url: string
}

/** 'open' = taking work · 'limited' = a few slots · 'closed' = fully booked */
export type AvailabilityStatus = 'open' | 'limited' | 'closed'

/** The Arabic accent: one or two words, never more. */
export type ArabicAccent = {
  /** The word(s) in Arabic script */
  text: string
  /** Your hand-written Thuluth as an SVG inside /public, e.g.
   *  '/brand/word-ar.svg'. Until that file exists, `text` is set in the
   *  Amiri typeface as a placeholder. */
  svg: string
}

/** The home page's first screen */
export type HeroConfig = {
  /** Two short lines beside your name */
  tagline: [string, string]
  /** The large word across the bottom of the screen (shown in capitals) */
  word: string
  /** The Arabic word above it */
  arabic: ArabicAccent & {
    /** Typeset version only: how many characters come before the long
     *  stroke (kashida). Leave out to place it before the last letter. */
    kashidaAfter?: number
    /** Typeset version only: how far the stroke reaches, in percent of the
     *  screen width (desktop) */
    kashidaLength?: number
  }
  /** Your signature, bottom right, as an SVG inside /public, e.g.
   *  '/brand/signature.svg'. Nothing is shown until the file exists. */
  signature: { svg: string }
  /** The year, in an outlined pill above the large word */
  showYear: boolean
}

export type SiteConfig = {
  /** Your name: the wordmark, and the heading of the home page */
  name: string
  /** A short professional title, e.g. 'Painter, embroiderer and designer' */
  role: string
  /** About 150 characters, used by search engines and link previews */
  description: string
  email: string
  location: string
  availability: {
    status: AvailabilityStatus
    /** Short status, e.g. 'Commissions open' */
    label: string
    /** One sentence with details, e.g. 'Booking portraits for spring 2027.' */
    detail: string
  }
  socials: SocialLink[]
  hero: HeroConfig
}

export type NavItem = {
  label: string
  href: Route
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Page text                                                                 */
/* ────────────────────────────────────────────────────────────────────────── */

/** The heading block at the top of a page */
export type PageCopy = {
  /** The page title, in sentence case */
  title: string
  /** A sentence or two under the title */
  intro: string
  /** For search results and link previews (about 150 characters) */
  description: string
}

export type HomeCopy = {
  /** Heading above the salon wall of selected works */
  selectedWorksTitle: string
  /** The story beside the first self portrait, in English and Arabic */
  story: {
    title: string
    /** The title in Arabic */
    titleArabic: string
    /** A few sentences, one string per paragraph */
    english: string[]
    /** The same story in Arabic, one string per paragraph */
    arabic: string[]
    /** Text of the link to the About page */
    linkLabel: string
  }
  /** The three walls: Paintings, Stitch, Digital */
  walls: {
    title: string
  }
  /** One work told in full */
  studio: {
    title: string
    /** The work to feature (its slug in content/artworks.ts) */
    slug: string
    linkLabel: string
  }
  commissions: {
    title: string
    text: string
    /** Link to the Contact page */
    primaryLabel: string
    /** Link to the page about how commissions work */
    secondaryLabel: string
    /** The contact block beside it */
    talkTitle: string
    talkText: string
  }
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Artworks                                                                  */
/* ────────────────────────────────────────────────────────────────────────── */

/** Which wall a work hangs on: Paintings, Stitch or Digital */
export type Discipline = 'painting' | 'stitch' | 'digital'

/** How large a work hangs on a salon wall, relative to its neighbours */
export type HangSize = 'large' | 'medium' | 'small'

export type Artwork = {
  /** The web address of the work: lowercase words joined by hyphens, e.g. 'self-portrait-in-red' */
  slug: string
  /** Sentence case, e.g. 'Self portrait in red' */
  title: string
  discipline: Discipline
  /** true = a self portrait: hangs without a frame, under its own light */
  selfPortrait: boolean
  year: number
  /** e.g. 'Oil on linen' */
  medium: string
  /** e.g. '60 × 80 cm' */
  dimensions: string
  /** Path inside /public, e.g. '/artworks/self-portrait-in-red.jpg' */
  image: string
  /** Describe the work for people using screen readers. */
  alt: string
  focalPoint: FocalPoint
  /** A few sentences about the work. Separate paragraphs with a blank line. */
  description: string
  /** Sketches, work in progress and (for stitch) process photos. Shown only
   *  on the work's own page, never on the gallery walls. Use [] for none. */
  process: ImageAsset[]
  /** true = shown on the home page */
  featured: boolean
  /** How large it hangs on the salon wall. Self portraits usually 'large'. */
  hang: HangSize
  /** Sorting: lower numbers come first */
  order: number
}

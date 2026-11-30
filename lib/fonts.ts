import localFont from 'next/font/local'

/*
 * Both typefaces are self-hosted from styles/fonts/ (SIL Open Font
 * Licence), so the site never waits on Google, in development or at build
 * time. next/font still preloads them and generates size-matched fallbacks,
 * so text doesn't jump when a font arrives.
 */

/*
 * Host Grotesk: the one typeface for the whole site. A variable font (one
 * file, Latin, every weight); the site only ever uses Light (300) and
 * Regular (400), through --weight-light and --weight-regular. No italic.
 */
export const hostGrotesk = localFont({
  src: '../styles/fonts/host-grotesk-latin-variable.woff2',
  weight: '300 800',
  style: 'normal',
  variable: '--font-host-grotesk',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

/*
 * Amiri (Arabic letters only): a stand-in for the Arabic word and the
 * signature until the artist's own lettering (SVG) is added.
 */
export const amiri = localFont({
  src: '../styles/fonts/amiri-arabic-400.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-amiri',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

/*
 * MadInk: a soft, inky display face (Latin only), used for the large word
 * across the hero. Licence: free for personal use (exfont.com).
 */
export const madInk = localFont({
  src: '../styles/fonts/madink-regular.otf',
  weight: '400',
  style: 'normal',
  variable: '--font-madink',
  display: 'swap',
  adjustFontFallback: 'Arial',
})

export const fontVariables = `${hostGrotesk.variable} ${amiri.variable} ${madInk.variable}`

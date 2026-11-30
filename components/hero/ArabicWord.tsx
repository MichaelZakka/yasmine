import { cn } from '@/lib/cn'

import styles from './Hero.module.css'

/** Arabic tatweel: the joining stroke a kashida is drawn from */
const TATWEEL = 'ـ'


type ArabicWordProps = {
  text: string
  /** Prepared SVG markup, when the artist has provided her Thuluth */
  svgMarkup: string | null
  /** Typeset version: characters before the long stroke */
  kashidaAfter?: number
  className?: string
}

/**
 * The Arabic word above the large Latin word: the artist's own lettering
 * (SVG) when there is one; until then a placeholder set in Amiri, with the
 * kashida drawn as a separate stroke on the baseline that stretches with
 * the screen. Decorative: hidden from assistive technology (the name is the
 * page heading).
 */
export function ArabicWord({ text, svgMarkup, kashidaAfter, className }: ArabicWordProps) {
  if (svgMarkup) {
    return (
      <div
        className={cn(styles.arabicSvg, className)}
        lang="ar"
        dir="rtl"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
    )
  }

  const letters = Array.from(text)
  const split = Math.min(Math.max(kashidaAfter ?? letters.length - 1, 1), letters.length - 1)
  const head = letters.slice(0, split).join('') + TATWEEL
  const tail = TATWEEL + letters.slice(split).join('')

  return (
    <div className={cn(styles.arabic, className)} lang="ar" dir="rtl" aria-hidden="true" data-placeholder="amiri">
      <span className={styles.arInk}>{head}</span>
      <span className={styles.kashida}>
        {/* A calligrapher's stroke: full weight where it leaves one letter
            and where it reaches the next, easing a little in between */}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false">
          <path d="M1000 0 C 700 4 300 4 0 0 L 0 100 C 300 96 700 96 1000 100 Z" />
        </svg>
      </span>
      <span className={styles.arInk}>{tail}</span>
    </div>
  )
}

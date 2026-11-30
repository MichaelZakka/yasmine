import Link from 'next/link'

import { MenuButton } from '@/components/layout/SiteMenu'
import { Spotlight } from '@/components/light/Spotlight'
import { mainNav } from '@/content/navigation'
import { site } from '@/content/site'
import { readInlineSvg } from '@/lib/assets'
import { cn } from '@/lib/cn'
import type { CSSVars } from '@/lib/css'
import { BUILD_YEAR } from '@/lib/year'

import { ArabicWord } from './ArabicWord'
import styles from './Hero.module.css'
import { HeroStage } from './HeroStage'

/**
 * Width of a word in ems, set in MadInk, in capitals: keeps the word from
 * ever growing wider than the screen. Measured for the default word (5.84em,
 * rounded up); other words are estimated.
 */
const MEASURED_EM_WIDTH: Record<string, number> = { PORTFOLIO: 5.9 }

function emWidth(word: string) {
  const upper = word.toUpperCase()
  return MEASURED_EM_WIDTH[upper] ?? Math.max(1, Array.from(upper).length * 0.68)
}

// Read once, when this module loads: the same for every visitor, and
// reading files mid-render trips Next's prerender checks in development.
const { hero } = site
const ARABIC_SVG = readInlineSvg(hero.arabic.svg)
const SIGNATURE_SVG = readInlineSvg(hero.signature.svg)

/**
 * The first screen, a typographic composition in the dark room:
 *
 *   Yasmine  │ Painter, embroiderer      Paintings  Stitch  Digital  About  Contact
 *   Al Masry │ and designer
 *
 *                    (the empty room; the lamp hangs over the words)
 *
 *   ( 2026 )                     بـورتفـوليـــــــــــــــــــــــو
 *   PORTFOLIO                                              (signature)
 *
 * One lamp, anchored at the top centre of the words, lights the room from
 * above. All the type is flat white.
 */
export function Hero() {
  const [firstName, ...otherNames] = site.name.split(' ')

  const style: CSSVars = {
    '--word-em': emWidth(hero.word),
    '--nav-count': mainNav.length,
    '--kashida-length': `${hero.arabic.kashidaLength ?? 46}vw`,
  }

  return (
    <HeroStage className={styles.hero} style={style} labelledBy="hero-name">
      {/* ── The top bar: name, tagline, navigation ─────────────────────── */}
      <div className={styles.topBar} data-hero-topbar="">
        <div className={styles.identity}>
          <h1 id="hero-name" className={styles.name}>
            {firstName}
            <br />
            {otherNames.join(' ')}
          </h1>
          <span className={styles.divider} aria-hidden="true" />
          <p className={styles.tagline}>
            <span>{hero.tagline[0]}</span> <span>{hero.tagline[1]}</span>
          </p>
        </div>
        <nav aria-label="Main" className={styles.nav}>
          <ul role="list" className={styles.navList}>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MenuButton className={styles.menuButton} />
      </div>

      {/* ── The words, under the lamp ──────────────────────────────────── */}
      <Spotlight reveal="load" className={styles.lamp}>
        <div className={styles.words}>
          {hero.showYear ? (
            <p className={styles.year} aria-hidden="true">
              {BUILD_YEAR}
            </p>
          ) : null}
          <ArabicWord
            text={hero.arabic.text}
            svgMarkup={ARABIC_SVG}
            kashidaAfter={hero.arabic.kashidaAfter}
            className={styles.arabicArea}
          />
          <div className={styles.word} aria-hidden="true">
            {hero.word}
          </div>
          {SIGNATURE_SVG ? (
            <div
              className={cn(styles.signature, styles.signatureSvg)}
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: SIGNATURE_SVG }}
            />
          ) : null}
        </div>
      </Spotlight>

    </HeroStage>
  )
}

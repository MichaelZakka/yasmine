import type { Metadata } from 'next'

import { LitText } from '@/components/light/LitText'
import { Spotlight } from '@/components/light/Spotlight'
import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import type { CSSVars } from '@/lib/css'

import styles from './styleguide.module.css'

/*
 * DEVELOPMENT ONLY: a living reference of the design tokens.
 * Visit /styleguide while running `npm run dev`. The `.dev.tsx` extension
 * keeps this page (and its CSS) out of production builds entirely.
 */

export const metadata: Metadata = {
  title: 'Style guide',
  robots: { index: false, follow: false },
}

const palette = [
  { name: 'Void', token: '--void', role: 'Page background, everywhere' },
  { name: 'Oxblood', token: '--oxblood', role: 'Shadow side of the light; faint washes' },
  { name: 'Surface', token: '--surface', role: 'Header, menu' },
  { name: 'Rust', token: '--rust', role: 'Halo of the light; hairline details' },
  { name: 'Rust lit', token: '--rust-lit', role: 'Links, nav underline, focus (5.5:1)' },
  { name: 'Text', token: '--text', role: 'Headings and body text' },
  { name: 'Muted', token: '--muted', role: 'Captions, dates (6.3:1)' },
  { name: 'Lamp', token: '--lamp', role: 'Light only, at 8–19%' },
]

const scale = [
  { token: '--text-name', sample: 'Yasmine Al Masry', lit: true, weight: 300 },
  { token: '--text-heading', sample: 'Selected works', lit: false, weight: 300 },
  { token: '--text-title', sample: 'Self portrait 1', lit: true, weight: 400 },
  { token: '--text-body', sample: 'Body text: fifteen to sixteen pixels, about sixty-five characters a line.', lit: false, weight: 400 },
  { token: '--text-caption', sample: 'Oil on linen · 60 × 80 cm · 2026', lit: false, weight: 400 },
  { token: '--text-label', sample: 'Paintings  Stitch  Digital  About  Contact', lit: false, weight: 400 },
]

export default function StyleguidePage() {
  return (
    <Container className={styles.page}>
      <h1 className="heading">Style guide</h1>

      <section className={styles.section} aria-labelledby="sg-palette">
        <h2 id="sg-palette" className="heading">Palette</h2>
        <ul role="list" className={styles.swatches}>
          {palette.map((colour) => (
            <li key={colour.token} className={styles.swatch}>
              <span className={styles.chip} style={{ '--chip': `var(${colour.token})` } as CSSVars} />
              <span>{colour.name}</span>
              <code className="caption">{colour.token}</code>
              <span className="caption">{colour.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="sg-type">
        <h2 id="sg-type" className="heading">Type</h2>
        <ul role="list" className={styles.scale}>
          {scale.map((step) => (
            <li key={step.token} className={styles.step}>
              <code className="caption">{step.token}</code>
              <span style={{ fontSize: `var(${step.token})`, fontWeight: step.weight } as CSSVars}>
                {step.lit ? <LitText>{step.sample}</LitText> : step.sample}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="sg-light">
        <h2 id="sg-light" className="heading">The light</h2>
        <p className="caption">
          Spotlight: lamp → rust → oxblood → void, anchored at the top centre of what it lights.
        </p>
        <div className={styles.lightDemo}>
          <Spotlight reveal="none" className={styles.demoSpot}>
            <LitText className={styles.demoTitle}>Lit text under the lamp</LitText>
          </Spotlight>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="sg-controls">
        <h2 id="sg-controls" className="heading">Controls</h2>
        <div className={styles.row}>
          <Button>Primary</Button>
          <Button variant="ghost">Ghost</Button>
          <ButtonLink href="/" variant="text">
            Text link
          </ButtonLink>
          <AvailabilityBadge status="open" label="Commissions open" />
        </div>
      </section>
    </Container>
  )
}

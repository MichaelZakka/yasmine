// Global styles first: tokens.css declares the cascade-layer order.
import '@/styles/tokens.css'
import '@/styles/globals.css'
import '@/styles/typography.css'

import type { Metadata, Viewport } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { SiteMenuProvider } from '@/components/layout/SiteMenu'
import { SkipLink } from '@/components/layout/SkipLink'
import { CursorLight } from '@/components/light/CursorLight'
import { LightSweep } from '@/components/light/LightSweep'
import { RevealObserver } from '@/components/light/RevealObserver'
import { Vignette } from '@/components/light/Vignette'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { mainNav } from '@/content/navigation'
import { site } from '@/content/site'
import { fontVariables } from '@/lib/fonts'
import { getSiteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: `${site.name}, ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
}

export const viewport: Viewport = {
  themeColor: '#050403',
  colorScheme: 'dark',
}

/**
 * Runs before the first paint. `data-js` lets lit things start in the dark
 * only when JavaScript is there to bring them up. If the site's scripts have
 * not started after 4 seconds (a failed download, say), it is removed again,
 * so nothing is ever left in the dark. <RevealObserver> marks the start.
 */
const PRE_PAINT_SCRIPT = `(function(d){d.setAttribute('data-js','');setTimeout(function(){if(!d.hasAttribute('data-hydrated'))d.removeAttribute('data-js')},4000)})(document.documentElement)`

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body id="top">
        <SkipLink />
        <MotionProvider>
          <SiteMenuProvider
            items={mainNav}
            site={{
              name: site.name,
              email: site.email,
              location: site.location,
              socials: site.socials,
            }}
          >
            <SmoothScroll />
            <RevealObserver />
            {/* The room: the vignette sits behind the content, above the light */}
            <Vignette />
            <CursorLight />
            <Header />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <LightSweep />
          </SiteMenuProvider>
        </MotionProvider>
      </body>
    </html>
  )
}

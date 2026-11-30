# Yasmine Al Masry: portfolio

The portfolio of painter and visual designer Yasmine Al Masry, designed around a single idea
taken from Rembrandt: **light emerging from darkness**. The page is a dark gallery; every
work is lit by its own lamp.

> **Status:** being built in five phases. Phases 1 (foundations) and 2 (light, motion
> and the home hero) are complete.
> Pages marked "In progress" will be filled in by the later phases listed at the bottom.

---

## For Yasmine: updating the site

Everything you will want to change lives in the **`content/`** folder. You never need to
touch the `app/` or `components/` folders.

Open any file in `content/`, change the text **between the quotes**, save, and the site
updates. Lines marked `PLACEHOLDER` are sample text waiting for yours.

| What you want to change                                   | File                     |
| --------------------------------------------------------- | ------------------------ |
| Name, tagline, email, location, social links, availability | `content/site.ts`        |
| The heading and introduction at the top of each page      | `content/pages.ts`       |
| The menu links and their order                            | `content/navigation.ts`  |

**The home page's opening screen** is set in `content/site.ts`, under `hero`: your name,
the two tagline lines, the big word (`heroWord`), the year pill (`badge`, leave it out to
show the current year) and the links across the top. Three images belong to it:

| What                           | File                                                       |
| ------------------------------ | ---------------------------------------------------------- |
| Your self-portrait             | any image in `public/artworks/`; set `portrait.src` and `portrait.focalPoint` (where the face is, in %). Set `portrait: null` for a purely typographic opening. |
| Your signature (shown in russet) | `public/brand/signature.svg` (any SVG; strokes are drawn on like ink) |
| Your Arabic calligraphy        | `public/brand/word-ar.svg`; give the long stroke `id="kashida"` so it draws on its own. Until this file exists, the word is set in the Amiri typeface. |

The portrait and signature shipped with the site are **placeholders**.

**Italics in headings:** wrap words in asterisks. `'Selected *work*'` shows as Selected *work*.

**Availability:** in `content/site.ts`, set `status` to `'open'`, `'limited'` or `'closed'`.
While it is `'open'`, a small ember glows next to "Contact" in the menu.

**Social links:** paste the full address of each profile (starting with `https://`) into
`content/site.ts`. Remove a line to hide that platform.

**If something goes wrong:** the editor underlines mistakes in red, such as a missing comma
or quote. Hover over any field name to read what it is for. If the site stops building, the
error message names the file and line.

Adding paintings (drop an image into `public/artworks/` and add one entry to
`content/artworks.ts`) arrives in Phase 3. Step-by-step instructions will be added here.

---

## For developers

### Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint (Next.js, TypeScript and React Compiler rules)
npm run typecheck  # generate route types, then strict tsc
```

While `npm run dev` is running, **`/styleguide`** shows every design token: palette, type
scale, buttons, frames and icons. It is a `page.dev.tsx` file, so production builds leave it
out entirely.

### Stack

- **Next.js 16** (App Router, Turbopack) with **Cache Components**, Partial Prefetching and
  the **React Compiler** enabled. Every route currently prerenders as static HTML.
- **React 19.3**, **TypeScript 6** in strict mode (plus `noUncheckedIndexedAccess`).
  `typedRoutes` is on, so a broken internal link fails the build.
- **CSS Modules** plus global stylesheets in `styles/`, organised with `@layer`.
  No Tailwind, no UI kits, no CSS-in-JS.
- **Motion** (`motion/react`) through `LazyMotion`, so the animation engine loads after
  first paint. **Lenis** for weighted smooth scrolling (off with reduced motion).
- Page transitions use React's built-in `<ViewTransition>` (`app/template.tsx`): the old
  page dims into darkness, the next is lit.
- Fonts through `next/font/google`, self-hosted: **Host Grotesk** for the whole site
  (Light for display type, Regular for text, italic for emphasis), and **Amiri** only for
  the hero's Arabic word until the calligraphy SVG is added.

### Structure

```
app/            Routes. layout.tsx holds the shell (header, main, footer, atmosphere).
components/
  layout/       Header (+ hide-on-scroll shell, active nav, full-screen menu), Footer,
                SkipLink, Atmosphere (light pool, vignette, grain)
  ui/           Button, Container, PageHeader, AvailabilityBadge, SocialLinks, Monogram,
                icons (inline SVG, including social brands)
  motion/       MotionProvider, SmoothScroll (Lenis), RevealText (heading reveals)
  light/        AmbientLight, LanternCursor, Spotlight, EmergeImage, useCandleFlicker
  hero/         The home hero (layout, intro timeline, lit type, scroll-out)
  gallery/      Phase 3: masonry grid, lightbox
content/        Editable content (typed; see lib/types.ts)
lib/            Content model types, fonts, helpers
styles/         tokens.css (design tokens + layer order), globals.css, typography.css
public/         artworks/ and cv/ (PDF downloads)
```

### Design system in brief

- **One light source, upper-left.** Gradients brighten toward the top-left; every
  `box-shadow` falls bottom-right. Pressed buttons move 1px away from the light.
- **Pigment palette** in `styles/tokens.css`. Darks are umbers, lights are lead-white,
  never pure black or white. Russet and burgundy carry the identity.
  - Contrast (on umber-black): parchment ≈ 14:1, muted ≈ 6.9:1, ochre ≈ 7.1:1.
  - Russet is 3.2:1, so it is used for display type of 24px or larger, on umber-black or
    bitumen only. Burgundy and madder are never used for text.
- **Atmosphere** (light pool, vignette, canvas grain) sits behind all content, so artworks
  are never tinted or filtered.
- **Motion:** long ease-outs (`--ease-lamp: cubic-bezier(0.22, 1, 0.36, 1)`), 600–1400ms
  for reveals, 200–300ms for hovers. `prefers-reduced-motion` turns animation off globally.

### Notes on this Next.js version

- Every page is fully static. The © year and hero badge come from `BUILD_YEAR`, set in
  `next.config.ts` at build time (reading the clock during rendering is not allowed with
  Cache Components). Files in `/public` (SVGs, image sizes) are read when modules load,
  never mid-render, so keep pages static if you add data fetching.
- Routes stay mounted (hidden by React `<Activity>`) after you navigate away. Transient UI
  such as the menu resets itself rather than relying on unmounting.
- `app/not-found.tsx` is built only from shared components: Next preloads the 404 page's
  stylesheet on every page, so a page-specific CSS module there causes an "unused preload"
  warning. In `next dev` a similar warning still appears because dev builds don't merge CSS
  chunks; production builds are clean.

---

## Build phases

1. ✅ **Foundations:** TypeScript setup, design tokens, typography, layout shell (header,
   full-screen menu, footer, skip link, atmosphere), content model, page shells.
2. ✅ **Light & motion:** AmbientLight, LanternCursor, Spotlight, EmergeImage, candle flicker,
   text reveals, page transitions, Lenis; the home hero with the self-portrait.
3. **Gallery & lightbox:** filterable masonry grid, museum labels, intercepted-route
   lightbox with zoom, detail shots and keyboard/swipe navigation.
4. **Remaining pages:** Projects (MDX), Studies, About, CV (with print stylesheet),
   Exhibitions, Services.
5. **Contact & polish:** contact form (Server Action, validation, spam protection, Resend),
   SEO (metadata, Open Graph images, JSON-LD, sitemap), accessibility and performance pass.

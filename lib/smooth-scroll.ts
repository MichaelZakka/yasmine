import type Lenis from 'lenis'

/* The page's Lenis instance, if smooth scrolling is running (it is not when
   the visitor prefers reduced motion). */

let instance: Lenis | null = null

export function setLenis(lenis: Lenis | null) {
  instance = lenis
}

/** Freeze scrolling, e.g. while the full-screen menu is open. */
export function pauseScroll() {
  instance?.stop()
}

export function resumeScroll() {
  instance?.start()
}

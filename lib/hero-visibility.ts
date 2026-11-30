/*
 * Whether the home hero's own top bar (name, tagline, navigation) is on
 * screen. While it is, the site header steps aside (only on the home page;
 * other pages ignore this). Starts as "visible", so the header never flashes
 * over the hero before the bar has been measured.
 */

let topBarVisible = true
const listeners = new Set<() => void>()

export function setHeroTopBarVisible(visible: boolean) {
  if (visible === topBarVisible) return
  topBarVisible = visible
  for (const listener of listeners) listener()
}

export function subscribeHeroTopBar(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getHeroTopBarVisible() {
  return topBarVisible
}

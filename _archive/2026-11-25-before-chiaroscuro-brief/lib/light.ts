/*
 * The lantern's position, shared with anything that wants to be lit by it
 * (the hero's type, depth layers). Published once per animation frame by
 * <LanternCursor>; no React state is involved.
 */

export type LightFrame = {
  /** Viewport position in px */
  x: number
  y: number
  /** Normalised position: -1 (left/top) … 1 (right/bottom) */
  nx: number
  ny: number
}

type Listener = (frame: LightFrame) => void

const listeners = new Set<Listener>()
let latest: LightFrame | null = null

export function publishLight(frame: LightFrame) {
  latest = frame
  for (const listener of listeners) listener(frame)
}

/** Subscribe to lantern frames. Returns an unsubscribe function. */
export function subscribeLight(listener: Listener): () => void {
  listeners.add(listener)
  if (latest) listener(latest)
  return () => {
    listeners.delete(listener)
  }
}

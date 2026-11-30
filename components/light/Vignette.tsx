import styles from './Vignette.module.css'

/**
 * The corners of the room falling away to black. Fixed to the viewport,
 * above the light and the washes but below the content, so it deepens the
 * room without ever dimming text or artworks.
 */
export function Vignette() {
  return <div className={styles.vignette} aria-hidden="true" />
}

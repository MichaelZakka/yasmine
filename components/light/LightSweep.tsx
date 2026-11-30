import styles from './LightSweep.module.css'

/**
 * An empty, fixed layer named for the View Transitions API. During a page
 * change its transition group carries the light sweep: a soft band of lamp
 * light passing from the top of the screen to the bottom while the new page
 * comes up (see the ::view-transition rules in styles/globals.css).
 * Between page changes it paints nothing.
 */
export function LightSweep() {
  // Named inline: CSS Modules would rename a view-transition-name, and the
  // global ::view-transition rules need the plain name.
  return <div className={styles.sweep} style={{ viewTransitionName: 'light-sweep' }} aria-hidden="true" />
}

import type { ReactNode } from 'react'

import styles from './PhaseNote.module.css'

/** TEMPORARY: marks a page or section that a later step will build. */
export function PhaseNote({ children }: { children: ReactNode }) {
  return (
    <aside className={styles.note}>
      <p className={styles.heading}>Coming in the next step</p>
      <p>{children}</p>
    </aside>
  )
}

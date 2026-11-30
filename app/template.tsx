import { ViewTransition, type ReactNode } from 'react'

/**
 * Page transitions: a short crossfade between pages (see the
 * ::view-transition rules in styles/globals.css).
 * Uses the browser's View Transitions API through React; browsers without it
 * simply change pages instantly.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}

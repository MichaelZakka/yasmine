import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Container } from './Container'
import styles from './PageHeader.module.css'

type PageHeaderProps = {
  /** The page title, in sentence case */
  title: string
  intro?: ReactNode
  /** Links or buttons in a row under the intro */
  actions?: ReactNode
  children?: ReactNode
  className?: string
}

/** The heading block at the top of a page: flat, in shadow, no light. */
export function PageHeader({ title, intro, actions, children, className }: PageHeaderProps) {
  return (
    <Container as="header" className={cn(styles.header, className)}>
      <h1 className="heading">{title}</h1>
      {intro ? <div className={styles.intro}>{intro}</div> : null}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
      {children}
    </Container>
  )
}

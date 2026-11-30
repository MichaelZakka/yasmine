import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import styles from './Container.module.css'

type ContainerProps<T extends ElementType> = {
  as?: T
  size?: 'default' | 'wide' | 'narrow'
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

/** Centres content with fluid side gutters (16px on phones, 48px on desktops). */
export function Container<T extends ElementType = 'div'>({
  as,
  size = 'default',
  className,
  children,
  ...rest
}: ContainerProps<T>) {
  const Tag: ElementType = as ?? 'div'
  return (
    <Tag className={cn(styles.container, size !== 'default' && styles[size], className)} {...rest}>
      {children}
    </Tag>
  )
}

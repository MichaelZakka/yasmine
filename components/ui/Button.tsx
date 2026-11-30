import type { Route } from 'next'
import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/lib/cn'

import styles from './Button.module.css'
import { ArrowRightIcon, ArrowUpRightIcon, DownloadIcon, MailIcon } from './icons'

type Variant = 'primary' | 'ghost' | 'text'
type Size = 'md' | 'lg'
type IconName = 'arrow' | 'external' | 'download' | 'mail'

type StyleProps = {
  variant?: Variant
  size?: Size
  icon?: IconName
  className?: string
  children: ReactNode
}

const icons = {
  arrow: ArrowRightIcon,
  external: ArrowUpRightIcon,
  download: DownloadIcon,
  mail: MailIcon,
} satisfies Record<IconName, unknown>

function classesFor({ variant = 'primary', size = 'md', className }: Omit<StyleProps, 'children'>) {
  return cn(styles.button, styles[variant], size === 'lg' && styles.lg, className)
}

function Content({ icon, children }: Pick<StyleProps, 'icon' | 'children'>) {
  const Icon = icon ? icons[icon] : null
  return (
    <>
      <span className={styles.label}>{children}</span>
      {Icon ? <Icon className={styles.icon} size={16} /> : null}
    </>
  )
}

/** An internal link styled as a button. `href` is type-checked against real routes. */
export function ButtonLink<T extends string>({
  href,
  variant,
  size,
  icon,
  className,
  children,
}: StyleProps & { href: Route<T> }) {
  return (
    <Link href={href} className={classesFor({ variant, size, className })}>
      <Content icon={icon}>{children}</Content>
    </Link>
  )
}

/** A plain anchor styled as a button: e-mail, downloads, external sites. */
export function ButtonAnchor({
  href,
  variant,
  size,
  icon,
  className,
  children,
  external = false,
  download,
}: StyleProps & { href: string; external?: boolean; download?: boolean | string }) {
  return (
    <a
      href={href}
      className={classesFor({ variant, size, className })}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
    >
      <Content icon={icon}>
        {children}
        {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
      </Content>
    </a>
  )
}

/** A real <button>, for forms and in-page actions. */
export function Button({
  variant,
  size,
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: StyleProps & Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className'>) {
  return (
    <button type={type} className={classesFor({ variant, size, className })} {...rest}>
      <Content icon={icon}>{children}</Content>
    </button>
  )
}

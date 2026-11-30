'use client'

import { m, useReducedMotion, type Variants } from 'motion/react'
import Link from 'next/link'
import { createContext, use, useEffect, useId, useRef, useState, type ReactNode } from 'react'

import { MenuIcon, SocialIcon } from '@/components/ui/icons'
import { site as siteContent } from '@/content/site'
import { pauseScroll, resumeScroll } from '@/lib/smooth-scroll'
import type { NavItem, SiteConfig } from '@/lib/types'

import { isActivePath } from './NavLinks'
import styles from './SiteMenu.module.css'

type MenuSite = Pick<SiteConfig, 'name' | 'email' | 'location' | 'socials'>

type MenuContextValue = {
  open: (trigger: HTMLElement) => void
  isOpen: boolean
  dialogId: string
}

const MenuContext = createContext<MenuContextValue | null>(null)

function useSiteMenu() {
  const value = use(MenuContext)
  if (!value) throw new Error('MenuButton must be rendered inside <SiteMenuProvider>')
  return value
}

const TAGLINE = siteContent.hero.tagline
  .join(' ')
  .replace(/,?\s+and\s+/, ', ')
  .split(/,\s*/)
  .join(' · ')

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const EASE_IN = [0.55, 0, 0.75, 0.2] as const

/* One short fade in, a slightly quicker fade out */
const panelVariants = {
  open: { opacity: 1, transition: { duration: 0.3, ease: EASE_OUT } },
  closed: { opacity: 0, transition: { duration: 0.2, ease: EASE_IN } },
} satisfies Variants

const reducedPanelVariants = {
  open: { opacity: 1, transition: { duration: 0.15 } },
  closed: { opacity: 0, transition: { duration: 0.15 } },
} satisfies Variants

/**
 * The full-screen menu, shared by every "Menu" button on the site. A native
 * <dialog> provides the focus trap, the inert page behind it and
 * Escape-to-close; Motion handles the fade.
 */
export function SiteMenuProvider({
  items,
  site,
  children,
}: {
  items: NavItem[]
  site: MenuSite
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [currentPath, setCurrentPath] = useState<string>()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const dialogId = useId()
  const reduceMotion = useReducedMotion()
  const variants = reduceMotion ? reducedPanelVariants : panelVariants

  function openMenu(trigger: HTMLElement) {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    triggerRef.current = trigger
    setCurrentPath(window.location.pathname)
    document.documentElement.setAttribute('data-menu-open', '')
    pauseScroll()
    dialog.showModal()
    closeButtonRef.current?.focus()
    setOpen(true)
  }

  // Starts the closing animation; the dialog itself closes when it finishes.
  function closeMenu() {
    setOpen(false)
  }

  function release() {
    document.documentElement.removeAttribute('data-menu-open')
    resumeScroll()
  }

  function handleAnimationComplete(definition: unknown) {
    if (definition !== 'closed') return
    const dialog = dialogRef.current
    if (dialog?.open) dialog.close()
    release()
  }

  // Browser back/forward while the menu is open: close it.
  useEffect(() => {
    if (!open) return
    const onPopState = () => setOpen(false)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [open])

  // Never leave the page scroll-locked.
  useEffect(() => release, [])

  return (
    <MenuContext value={{ open: openMenu, isOpen: open, dialogId }}>
      {children}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className={styles.dialog}
        aria-label="Site menu"
        onCancel={(event) => {
          event.preventDefault()
          closeMenu()
        }}
        onClose={() => {
          setOpen(false)
          release()
          // Back to the button that opened it. Browsers only do this when the
          // button was focused first, which Safari never does on click.
          triggerRef.current?.focus({ preventScroll: true })
        }}
      >
        <m.div
          className={styles.panel}
          initial="closed"
          animate={open ? 'open' : 'closed'}
          variants={variants}
          onAnimationComplete={handleAnimationComplete}
        >
          <div className={styles.bar}>
            <div className={styles.identity}>
              <Link href="/" className={styles.name} onNavigate={closeMenu}>
                {site.name}
                <span className="visually-hidden">, home</span>
              </Link>
              <p className={styles.tagline}>{TAGLINE}</p>
            </div>
            <button ref={closeButtonRef} type="button" className={styles.close} onClick={closeMenu}>
              Close
            </button>
          </div>

          <nav aria-label="Main" className={styles.nav}>
            <ul role="list" className={styles.list}>
              {items.map((item) => {
                const active = isActivePath(item.href, currentPath)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.link}
                      aria-current={active ? 'page' : undefined}
                      onNavigate={closeMenu}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className={styles.meta}>
            <a className={styles.email} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className={styles.location}>{site.location}</p>
            {site.socials.length > 0 ? (
              <ul role="list" className={styles.socials}>
                {site.socials.map((social) => (
                  <li key={`${social.platform}-${social.url}`}>
                    <a
                      className={styles.socialLink}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`${social.label} (opens in a new tab)`}
                      title={social.label}
                    >
                      <SocialIcon platform={social.platform} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </m.div>
      </dialog>
    </MenuContext>
  )
}

/** A menu-icon button that opens the full-screen menu. */
export function MenuButton({ className }: { className?: string }) {
  const { open, isOpen, dialogId } = useSiteMenu()
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={dialogId}
      aria-label="Menu"
      onClick={(event) => open(event.currentTarget)}
    >
      <MenuIcon size={22} />
    </button>
  )
}

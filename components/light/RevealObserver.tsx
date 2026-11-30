'use client'

import { useEffect } from 'react'

const SELECTOR = '[data-reveal]:not([data-revealed])'

/**
 * Brings lit things up from the dark, once, as they scroll into view.
 * One observer for the whole site: any element with `data-reveal` gets
 * `data-revealed` when it is on screen, and its CSS does the rest. Elements
 * added later (after a page change) are picked up automatically.
 *
 * Unlit states only apply while `data-js` is on <html>. If the site's
 * scripts fail to start, the pre-paint script removes it after a few
 * seconds, so nothing is ever left in the dark.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-hydrated', '')
    if (!root.hasAttribute('data-js')) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-revealed', '')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    )

    const watch = (scope: ParentNode) => {
      for (const element of scope.querySelectorAll(SELECTOR)) observer.observe(element)
    }

    watch(document)

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue
          if (node.matches(SELECTOR)) observer.observe(node)
          watch(node)
        }
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer.disconnect()
    }
  }, [])

  return null
}

import { existsSync, readFileSync } from 'node:fs'
import { join, normalize, sep } from 'node:path'

import { readImageSize, type ImageSize } from './image-size'

/*
 * Server-only helpers that read files from /public while pages are built.
 * Every page is prerendered as static HTML, so these run at build time only.
 */

const PUBLIC_DIR = join(process.cwd(), 'public')

/** '/brand/x.svg' → absolute path inside /public (never outside it). */
function resolvePublic(src: string): string | null {
  const relative = (src.split(/[?#]/)[0] ?? '').replace(/^\/+/, '')
  const full = normalize(join(PUBLIC_DIR, relative))
  return full.startsWith(PUBLIC_DIR + sep) ? full : null
}

export function publicFileExists(src: string): boolean {
  const file = resolvePublic(src)
  return Boolean(file && existsSync(file))
}

/** Pixel size of an image in /public, or null if it is missing or unreadable. */
export function getImageSize(src: string): ImageSize | null {
  const file = resolvePublic(src)
  if (!file || !existsSync(file)) return null
  return readImageSize(readFileSync(file))
}

/**
 * An SVG from /public, prepared for inlining so CSS can colour and animate it:
 * scripts, event handlers and editor metadata are removed, the root's fixed
 * width/height is dropped (CSS sizes it), and every shape gets pathLength="1"
 * so its stroke can be drawn on.
 */
export function readInlineSvg(src: string): string | null {
  const file = resolvePublic(src)
  if (!file || !file.endsWith('.svg') || !existsSync(file)) return null

  let svg = readFileSync(file, 'utf8')
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|foreignObject|metadata)[\s\S]*?<\/\1>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/(href)\s*=\s*("\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, '')

  svg = svg.replace(/<svg\b([^>]*)>/i, (_match, attributes: string) => {
    const kept = attributes.replace(/\s(width|height)\s*=\s*("[^"]*"|'[^']*')/gi, '')
    return `<svg${kept} aria-hidden="true" focusable="false">`
  })

  svg = svg.replace(
    /<(path|line|polyline|polygon|circle|ellipse|rect)\b(?![^>]*\bpathLength=)/gi,
    '<$1 pathLength="1"',
  )

  return svg.includes('<svg') ? svg.trim() : null
}

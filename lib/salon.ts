import type { HangSize } from '@/lib/types'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  The salon wall
 *
 *  Works hang close together at different sizes, like a 17th-century gallery
 *  wall. Each work spans a number of grid columns (by its hang size and
 *  shape) and as many fine grid rows as its height needs. Works are hung
 *  shelf by shelf, filling the lowest open stretch of wall first.
 *
 *  Every grid measurement is a fraction of the wall's width, so a layout
 *  scales with the screen and can be worked out once, at build time, with no
 *  JavaScript in the browser. Only the space for each title (fixed type
 *  size) varies, so each layout covers a limited range of widths.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type SalonLayout = {
  /** The wall width (px) this layout starts at. Must match the @container
   *  queries in components/gallery/SalonWall.module.css. */
  minWidth: number
  /** The narrowest wall this layout is drawn at (px): title space is
   *  reserved for this width, so wider walls only gain a little air. */
  fromWidth: number
  columns: number
  /** Gap between works, as a fraction of one column's width */
  gap: number
  /** Grid rows per column width: more rows, a closer fit */
  rowsPerColumn: number
  /** Columns a portrait-shaped or square work spans */
  spans: Record<HangSize, number>
  /** Extra columns for a landscape work */
  landscapeBonus: number
}

const PHONE = {
  columns: 2,
  gap: 0.2,
  rowsPerColumn: 10,
  spans: { large: 2, medium: 1, small: 1 },
  landscapeBonus: 1,
} as const

const DESKTOP = {
  columns: 12,
  gap: 0.5,
  rowsPerColumn: 6,
  spans: { large: 5, medium: 3, small: 2 },
  landscapeBonus: 1,
} as const

export const SALON_LAYOUTS: SalonLayout[] = [
  { minWidth: 0, fromWidth: 288, ...PHONE },
  { minWidth: 400, fromWidth: 400, ...PHONE },
  {
    minWidth: 600,
    fromWidth: 600,
    columns: 8,
    gap: 0.45,
    rowsPerColumn: 6,
    spans: { large: 4, medium: 3, small: 2 },
    landscapeBonus: 1,
  },
  { minWidth: 860, fromWidth: 860, ...DESKTOP },
  { minWidth: 1200, fromWidth: 1200, ...DESKTOP },
]

/* Must match the title style in SalonWall.module.css */
const TITLE = {
  /** --text-title: 18px at a 360px screen → 22px at 1440px */
  size: (viewport: number) => Math.min(22, Math.max(18, 16.667 + viewport * 0.003704)),
  lineHeight: 1.3,
  /** Space between the work and its title, in ems */
  offset: 0.6,
  maxLines: 2,
  /** Average character width of Host Grotesk, in ems (generous) */
  charWidth: 0.55,
}

/** The screen width at which the wall is `wall` px wide (--edge margins) */
function viewportFor(wall: number) {
  let viewport = wall + 32
  for (let i = 0; i < 4; i++) viewport = wall + 2 * Math.min(48, Math.max(16, viewport * 0.03))
  return viewport
}

export type SalonEntry = {
  /** Width ÷ height */
  ratio: number
  hang: HangSize
  title: string
  /** Self portraits keep their size; other works may shrink to fill a gap */
  keepSize: boolean
}

export type SalonPlacement = {
  /** 1-based grid column and row */
  column: number
  row: number
  columnSpan: number
  rowSpan: number
}

/** How many upcoming works are considered for each open space */
const LOOKAHEAD = 4

/** A work may be hung down to this share of its usual width to fill a gap */
const MIN_SHRINK = 0.7

function spanFor(layout: SalonLayout, entry: SalonEntry) {
  const base = layout.spans[entry.hang]
  const bonus = entry.ratio >= 1.25 ? layout.landscapeBonus : 0
  return Math.min(layout.columns, base + bonus)
}

/*
 * Hanging, shelf by shelf: find the lowest open stretch of wall and hang the
 * first of the next few works that fits it. If none fits, a work that may
 * change size is hung a little smaller to fill the gap; if the gap is too
 * narrow for that, it is left as a breath of empty wall. Large works tend to
 * end up as centrepieces with smaller ones around them, as in a salon hang.
 */
function placeAll(layout: SalonLayout, entries: SalonEntry[]): SalonPlacement[] {
  const { columns, gap, rowsPerColumn } = layout
  const wall = layout.fromWidth
  const column = wall / (columns + (columns - 1) * gap)
  const rowHeight = column / rowsPerColumn
  const titleSize = TITLE.size(viewportFor(wall))
  const smallest = Math.min(...Object.values(layout.spans))
  /* Ledges this close (in rows) count as one shelf */
  const tolerance = Math.round(rowsPerColumn * 0.6)

  const rowsFor = (entry: SalonEntry, span: number) => {
    const width = span * column + (span - 1) * gap * column
    const charsPerLine = Math.max(1, Math.floor(width / (titleSize * TITLE.charWidth)))
    const lines = Math.min(TITLE.maxLines, Math.ceil(entry.title.length / charsPerLine))
    const height =
      width / entry.ratio + titleSize * (TITLE.offset + lines * TITLE.lineHeight) + gap * column
    return Math.ceil(height / rowHeight)
  }

  const skyline = new Array<number>(columns).fill(0)
  const at = (c: number) => skyline[c] ?? Number.POSITIVE_INFINITY
  const placements = new Array<SalonPlacement>(entries.length)
  const queue = entries.map((_, index) => index)

  while (queue.length > 0) {
    // The lowest open stretch of wall
    const low = Math.min(...skyline)
    let first = skyline.indexOf(low)
    let last = first
    while (first > 0 && at(first - 1) <= low + tolerance) first--
    while (last < columns - 1 && at(last + 1) <= low + tolerance) last++
    const width = last - first + 1

    // The first of the next few works that fits
    let pick = -1
    let span = 0
    queue.slice(0, LOOKAHEAD).forEach((index, k) => {
      const entry = entries[index]
      if (!entry) return
      const wanted = spanFor(layout, entry)
      if (pick === -1 && wanted <= width) {
        pick = k
        span = wanted
      }
    })

    if (pick === -1) {
      // Nothing fits (the stretch is narrower than every candidate, so it
      // never spans the whole wall and always has a neighbour)
      const resizable = queue.slice(0, LOOKAHEAD).findIndex((index) => {
        const entry = entries[index]
        return entry && !entry.keepSize && width >= Math.ceil(spanFor(layout, entry) * MIN_SHRINK)
      })
      if (width >= smallest && resizable !== -1) {
        // Hang the next work that may change size a little smaller
        pick = resizable
        span = width
      } else {
        // Too narrow: leave it as empty wall, level with its lower neighbour
        const level = Math.min(at(first - 1), at(last + 1))
        for (let c = first; c <= last; c++) skyline[c] = Math.max(at(c), level)
        continue
      }
    }

    const [index] = queue.splice(pick, 1)
    const entry = index === undefined ? undefined : entries[index]
    if (index === undefined || !entry) break

    const top = Math.max(...skyline.slice(first, first + span))
    const rowSpan = rowsFor(entry, span)
    for (let c = first; c < first + span; c++) skyline[c] = top + rowSpan
    placements[index] = { column: first + 1, row: top + 1, columnSpan: span, rowSpan }
  }

  return placements
}

/** Placements for every layout: result[layout][entry] */
export function hangSalon(entries: SalonEntry[]): SalonPlacement[][] {
  return SALON_LAYOUTS.map((layout) => placeAll(layout, entries))
}

/*
 * The thread: one wavy line of red running stitch that passes from work to
 * work in reading order, like thread through linen. Drawn in "column units"
 * (1 = one column's width), the same units the wall is laid out in, so one
 * SVG per layout scales exactly with the wall.
 */

/** Height of each wave, and length of each half-wave, in column units */
const WAVE_HEIGHT = 0.09
const HALF_WAVE = 0.45

export type SalonThread = {
  /** viewBox width and height, in column units */
  width: number
  height: number
  /** SVG path data */
  d: string
}

function wavyLine(ax: number, ay: number, bx: number, by: number): string {
  const dx = bx - ax
  const dy = by - ay
  const length = Math.hypot(dx, dy)
  if (length === 0) return ''
  const steps = Math.max(2, Math.round(length / HALF_WAVE))
  // Unit normal to the line
  const nx = -dy / length
  const ny = dx / length
  let d = ''
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps
    const t1 = (i + 1) / steps
    const side = i % 2 === 0 ? 1 : -1
    const cx = ax + dx * ((t0 + t1) / 2) + nx * WAVE_HEIGHT * 2 * side
    const cy = ay + dy * ((t0 + t1) / 2) + ny * WAVE_HEIGHT * 2 * side
    d += ` Q ${cx.toFixed(3)} ${cy.toFixed(3)} ${(ax + dx * t1).toFixed(3)} ${(ay + dy * t1).toFixed(3)}`
  }
  return d
}

/** The thread for each layout, through the centres of the works */
export function threadSalon(entries: SalonEntry[], placements: SalonPlacement[][]): SalonThread[] {
  return SALON_LAYOUTS.map((layout, index) => {
    const step = 1 + layout.gap
    const centres = (placements[index] ?? [])
      .map((placement, entry) => {
        const width = placement.columnSpan + (placement.columnSpan - 1) * layout.gap
        const ratio = entries[entry]?.ratio ?? 1
        return {
          row: placement.row,
          column: placement.column,
          x: (placement.column - 1) * step + width / 2,
          y: (placement.row - 1) / layout.rowsPerColumn + width / ratio / 2,
        }
      })
      // Reading order: top to bottom, then left to right
      .sort((a, b) => a.row - b.row || a.column - b.column)

    const rows = Math.max(0, ...(placements[index] ?? []).map((p) => p.row - 1 + p.rowSpan))
    const first = centres[0]
    let d = first ? `M ${first.x.toFixed(3)} ${first.y.toFixed(3)}` : ''
    for (let i = 1; i < centres.length; i++) {
      const a = centres[i - 1]
      const b = centres[i]
      if (a && b) d += wavyLine(a.x, a.y, b.x, b.y)
    }

    return {
      width: layout.columns + (layout.columns - 1) * layout.gap,
      height: rows / layout.rowsPerColumn,
      d,
    }
  })
}

/** A `sizes` attribute for a work, from the columns it spans */
export function salonSizes(placements: SalonPlacement[]): string {
  const share = (index: number) => {
    const layout = SALON_LAYOUTS[index]
    const placement = placements[index]
    if (!layout || !placement) return 1
    return Math.round((placement.columnSpan / layout.columns) * 100) / 100
  }
  return [
    `(min-width: 80rem) calc(${share(4)} * min(100vw, 90rem))`,
    `(min-width: 56rem) calc(${share(3)} * 100vw)`,
    `(min-width: 40rem) calc(${share(2)} * 100vw)`,
    `calc(${share(0)} * 100vw)`,
  ].join(', ')
}

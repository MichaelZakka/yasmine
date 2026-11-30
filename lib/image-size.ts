/**
 * Reads an image's pixel dimensions from its file header: JPEG (including the
 * EXIF rotation phones and cameras write), PNG, WebP, AVIF, GIF and SVG.
 * Pure JavaScript, so no native image library is needed at build time.
 */

export type ImageSize = { width: number; height: number }

const u16be = (d: Uint8Array, o: number) => ((d[o] ?? 0) << 8) | (d[o + 1] ?? 0)
const u16le = (d: Uint8Array, o: number) => (d[o] ?? 0) | ((d[o + 1] ?? 0) << 8)
const u24le = (d: Uint8Array, o: number) => u16le(d, o) | ((d[o + 2] ?? 0) << 16)
const u32be = (d: Uint8Array, o: number) => u16be(d, o) * 0x10000 + u16be(d, o + 2)
const u32le = (d: Uint8Array, o: number) => u16le(d, o) + u16le(d, o + 2) * 0x10000
const ascii = (d: Uint8Array, o: number, n: number) =>
  String.fromCharCode(...Array.from(d.subarray(o, o + n)))

function png(d: Uint8Array): ImageSize | null {
  if (d.length < 24 || d[0] !== 0x89 || ascii(d, 1, 3) !== 'PNG') return null
  return { width: u32be(d, 16), height: u32be(d, 20) }
}

function gif(d: Uint8Array): ImageSize | null {
  if (d.length < 10 || ascii(d, 0, 3) !== 'GIF') return null
  return { width: u16le(d, 6), height: u16le(d, 8) }
}

/** EXIF orientation (1–8) from a TIFF header starting at `tiff` */
function exifOrientation(d: Uint8Array, tiff: number): number | null {
  if (tiff + 8 > d.length) return null
  const little = ascii(d, tiff, 2) === 'II'
  const r16 = (o: number) => (little ? u16le(d, o) : u16be(d, o))
  const r32 = (o: number) => (little ? u32le(d, o) : u32be(d, o))
  const ifd = tiff + r32(tiff + 4)
  if (ifd + 2 > d.length) return null
  const entries = r16(ifd)
  for (let i = 0; i < entries; i++) {
    const entry = ifd + 2 + i * 12
    if (entry + 12 > d.length) break
    if (r16(entry) === 0x0112) return r16(entry + 8)
  }
  return null
}

function jpeg(d: Uint8Array): ImageSize | null {
  if (d[0] !== 0xff || d[1] !== 0xd8) return null
  let offset = 2
  let orientation = 1
  while (offset + 9 < d.length) {
    if (d[offset] !== 0xff) {
      offset++
      continue
    }
    const marker = d[offset + 1] ?? 0
    // Fill bytes and markers without a length field
    if (marker === 0xff) {
      offset++
      continue
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2
      continue
    }
    const length = u16be(d, offset + 2)
    if (marker === 0xe1 && ascii(d, offset + 4, 4) === 'Exif') {
      orientation = exifOrientation(d, offset + 10) ?? orientation
    }
    const isStartOfFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)
    if (isStartOfFrame) {
      const height = u16be(d, offset + 5)
      const width = u16be(d, offset + 7)
      // Orientations 5–8 are rotated a quarter turn: browsers display them swapped.
      return orientation >= 5 && orientation <= 8 ? { width: height, height: width } : { width, height }
    }
    offset += 2 + length
  }
  return null
}

function webp(d: Uint8Array): ImageSize | null {
  if (d.length < 30 || ascii(d, 0, 4) !== 'RIFF' || ascii(d, 8, 4) !== 'WEBP') return null
  const chunk = ascii(d, 12, 4)
  if (chunk === 'VP8X') return { width: 1 + u24le(d, 24), height: 1 + u24le(d, 27) }
  if (chunk === 'VP8 ') return { width: u16le(d, 26) & 0x3fff, height: u16le(d, 28) & 0x3fff }
  if (chunk === 'VP8L') {
    const b1 = d[22] ?? 0
    const b2 = d[23] ?? 0
    const b3 = d[24] ?? 0
    return {
      width: 1 + (((b1 & 0x3f) << 8) | (d[21] ?? 0)),
      height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)),
    }
  }
  return null
}

function avif(d: Uint8Array): ImageSize | null {
  if (d.length < 16 || ascii(d, 4, 4) !== 'ftyp') return null
  if (!['avif', 'avis', 'heic', 'heix', 'mif1', 'msf1'].includes(ascii(d, 8, 4))) return null
  // The first 'ispe' (image spatial extents) box describes the primary image.
  const limit = Math.min(d.length - 16, 1 << 16)
  for (let i = 12; i < limit; i++) {
    if (d[i] === 0x69 && ascii(d, i, 4) === 'ispe') {
      return { width: u32be(d, i + 8), height: u32be(d, i + 12) }
    }
  }
  return null
}

/** SVG: its width/height attributes, or failing those, its viewBox */
function svg(d: Uint8Array): ImageSize | null {
  const head = new TextDecoder().decode(d.subarray(0, 4096))
  const tag = head.match(/<svg\b[^>]*>/i)?.[0]
  if (!tag) return null
  const attribute = (name: string) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1]
  const width = Number.parseFloat(attribute('width') ?? '')
  const height = Number.parseFloat(attribute('height') ?? '')
  if (width > 0 && height > 0) return { width, height }
  const box = attribute('viewBox')?.trim().split(/[\s,]+/).map(Number)
  if (box?.length === 4 && (box[2] ?? 0) > 0 && (box[3] ?? 0) > 0) {
    return { width: box[2] ?? 0, height: box[3] ?? 0 }
  }
  return null
}

export function readImageSize(data: Uint8Array): ImageSize | null {
  const size = png(data) ?? gif(data) ?? jpeg(data) ?? webp(data) ?? avif(data) ?? svg(data)
  return size && size.width > 0 && size.height > 0 ? size : null
}

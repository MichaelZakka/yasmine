import type { CSSProperties } from 'react'

/** Inline styles that also accept CSS custom properties: { '--fx': '40%' } */
export type CSSVars = CSSProperties & { [property: `--${string}`]: string | number | undefined }

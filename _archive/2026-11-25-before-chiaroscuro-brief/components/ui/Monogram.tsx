type MonogramProps = {
  className?: string
  /** Leave out when the surrounding link already names the site */
  title?: string
}

/**
 * "YA" in engraved Roman capitals, in the current text colour.
 * The heavy strokes follow the classical pen angle; the hairlines are
 * deliberately fine, like letters cut into a picture frame.
 */
export function Monogram({ className, title }: MonogramProps) {
  return (
    <svg
      className={className}
      viewBox="2 3 63 33"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <g fill="currentColor">
        {/* Y */}
        <path d="M6 5.4h5l8.4 15.2h-3.8Z" />
        <path d="M26.6 5.4h1.6l-8.8 15.2h-1.5Z" />
        <rect x="15.6" y="20.4" width="3.8" height="13.8" />
        <rect x="3.6" y="5.4" width="9.8" height="0.95" />
        <rect x="24.4" y="5.4" width="6.4" height="0.95" />
        <rect x="12.4" y="33.25" width="10.2" height="0.95" />
        {/* A */}
        <path d="M46.6 5.4H48l-9.1 28.8h-1.4Z" />
        <path d="M47 5.4h3.6l10.1 28.8h-4.4Z" />
        <rect x="42" y="23.2" width="11.1" height="1" />
        <rect x="34.6" y="33.25" width="7.4" height="0.95" />
        <rect x="53.6" y="33.25" width="9.6" height="0.95" />
      </g>
    </svg>
  )
}

/**
 * The public address of the site, used for canonical URLs, Open Graph images
 * and the sitemap. Set NEXT_PUBLIC_SITE_URL once a domain is connected.
 */
export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return new URL(explicit)

  // Vercel provides the production domain automatically.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return new URL(`https://${vercel}`)

  return new URL(`http://localhost:${process.env.PORT ?? 3000}`)
}

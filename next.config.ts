import type { NextConfig } from 'next'

const isDevelopment = process.env.NODE_ENV === 'development'

const nextConfig: NextConfig = {
  // Files named `page.dev.tsx` (e.g. the /styleguide reference) exist only
  // while developing; production builds leave them out entirely.
  pageExtensions: isDevelopment ? ['dev.tsx', 'tsx', 'ts', 'jsx', 'js'] : ['tsx', 'ts', 'jsx', 'js'],
  env: {
    // The year the site was built: used by the © line.
    // Baking it in keeps every page fully static (no clock reads at runtime),
    // so content files in /public are only ever read during the build.
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Internal links are type-checked: a typo in an href fails the build.
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    // AVIF first (smallest), WebP as the fallback.
    formats: ['image/avif', 'image/webp'],
    // 75 for grids and thumbnails, 90 for the lightbox close-up view.
    qualities: [75, 90],
  },
}

export default nextConfig

import type { NextConfig } from 'next'
import { csp } from './src/lib/csp'
import { AD_PATHS } from './src/lib/pages'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  // allow-popups: ad clicks and Google's consent/ad-choices links open new windows.
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
]

const adPaths = AD_PATHS.filter((p) => p !== '/')
  .map((p) => p.slice(1))
  .join('|')

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  // Needed because the site has two root layouts, so no single layout can hold the 404 page.
  experimental: { globalNotFound: true },
  async headers() {
    // When several entries match, the last one wins.
    return [
      { source: '/:path*', headers: securityHeaders },
      // Shared links carry the user's text in ?s=. Send only the origin, so ads and analytics on the next page never see it.
      {
        source: '/create',
        headers: [{ key: 'Referrer-Policy', value: 'strict-origin' }],
      },
      // Ad pages get their policy, which needs a fresh nonce per request, from src/proxy.ts.
      { source: `/:path((?!(?:${adPaths})$).+)`, headers: [{ key: 'Content-Security-Policy', value: csp() }] },
    ]
  },
  async redirects() {
    // Single-hop, permanent redirects for common alternate paths.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'textsnapy.vercel.app' }],
        destination: 'https://www.textsnapy.com/:path*',
        permanent: true,
      },
      // The apex redirects to www here rather than at the domain level, so /ads.txt can answer 200 on the root domain AdSense checks.
      {
        source: '/',
        has: [{ type: 'host', value: 'textsnapy.com' }],
        destination: 'https://www.textsnapy.com/',
        permanent: true,
      },
      {
        source: '/:path((?!(?:ads|robots)\\.txt$).+)',
        has: [{ type: 'host', value: 'textsnapy.com' }],
        destination: 'https://www.textsnapy.com/:path',
        permanent: true,
      },
      // Pages merged on 28 December 2026. Keep these so old links and search results still work.
      { source: '/text-match-cut-generator', destination: '/', permanent: true },
      { source: '/text-effect-for-shorts', destination: '/text-effect-for-reels', permanent: true },
      { source: '/text-animation-generator', destination: '/kinetic-typography-generator', permanent: true },
      { source: '/editor', destination: '/create', permanent: true },
      { source: '/generator', destination: '/create', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-of-use', destination: '/terms', permanent: true },
      { source: '/cookie-policy', destination: '/cookies', permanent: true },
    ]
  },
}

export default config

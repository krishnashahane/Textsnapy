import type { NextConfig } from 'next'
import { adsenseSrc } from './src/lib/ads'
import { AD_PATHS } from './src/lib/pages'

const dev = process.env.NODE_ENV !== 'production'
const analyticsSrc = (process.env.NEXT_PUBLIC_ANALYTICS_SRC ?? '').trim()
const analyticsOrigin = /^https:\/\//.test(analyticsSrc) ? new URL(analyticsSrc).origin : ''

// Google's published AdSense hosts. Added whenever the AdSense loader is on the page.
const adHosts = [
  'https://pagead2.googlesyndication.com',
  'https://*.googlesyndication.com',
  'https://googleads.g.doubleclick.net',
  'https://adservice.google.com',
  'https://*.doubleclick.net',
  'https://*.google.com',
  'https://*.googleadservices.com',
  'https://fundingchoicesmessages.google.com',
  'https://*.gstatic.com',
  'https://*.adtrafficquality.google',
  'https://*.googletagservices.com',
]

/**
 * The enforced policy. Ad pages also allow Google's ad hosts and get Google's strict, nonce-based
 * policy in report-only mode from src/proxy.ts. Every other page allows no third-party hosts.
 */
const csp = (withAds: boolean) => {
  const hosts = withAds ? adHosts.join(' ') : ''
  return [
    "default-src 'self'",
    // Next.js inlines its bootstrap scripts, and statically rendered pages cannot carry per-request nonces.
    `script-src 'self' 'unsafe-inline' ${dev ? "'unsafe-eval'" : ''} ${analyticsOrigin} ${hosts}`,
    // Google's consent message styles itself with Google Fonts.
    `style-src 'self' 'unsafe-inline' ${withAds ? 'https://fonts.googleapis.com' : ''}`,
    `img-src 'self' data: blob: ${withAds ? 'https:' : ''}`,
    `font-src 'self' ${withAds ? 'https://fonts.gstatic.com' : ''}`,
    "media-src 'self' blob:",
    `connect-src 'self' ${analyticsOrigin} ${hosts}`,
    "worker-src 'self' blob:",
    `frame-src ${hosts || "'none'"}`,
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ]
    .map((d) => d.replace(/\s+/g, ' ').trim())
    .join('; ')
}

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp(false) },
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
      ...(adsenseSrc
        ? AD_PATHS.map((source) => ({
            source,
            headers: [{ key: 'Content-Security-Policy', value: csp(true) }],
          }))
        : []),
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
      { source: '/editor', destination: '/create', permanent: true },
      { source: '/generator', destination: '/create', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-of-use', destination: '/terms', permanent: true },
      { source: '/cookie-policy', destination: '/cookies', permanent: true },
    ]
  },
}

export default config

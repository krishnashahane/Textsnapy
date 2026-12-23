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
 * The enforced policy. Ad pages (the ones with a nonce) also allow Google's ad hosts; every other page
 * allows no third-party hosts.
 *
 * On ad pages the nonce sits in script-src only so that Next.js can read it: on Vercel this header
 * replaces the request header Next.js looks at. Browsers use script-src-elem and script-src-attr for
 * scripts, so what is enforced is the allowlist, without the nonce.
 */
export const csp = (nonce?: string) => {
  const withAds = !!nonce
  const hosts = withAds ? adHosts.join(' ') : ''
  const scripts = `'self' 'unsafe-inline' ${dev ? "'unsafe-eval'" : ''} ${analyticsOrigin} ${hosts}`
  return [
    "default-src 'self'",
    // Next.js inlines its bootstrap scripts, and statically rendered pages cannot carry per-request nonces.
    `script-src ${nonce ? `'nonce-${nonce}'` : ''} ${scripts}`,
    ...(nonce ? [`script-src-elem ${scripts}`, "script-src-attr 'unsafe-inline'"] : []),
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

/** The strict, nonce-based policy Google documents for AdSense: https://support.google.com/adsense/answer/16283098 */
export const strictAdCsp = (nonce: string) =>
  [
    "object-src 'none'",
    `script-src 'nonce-${nonce}' 'unsafe-inline' 'unsafe-eval' 'strict-dynamic' https: http:`,
    "base-uri 'none'",
  ].join('; ')

import { NextResponse, type NextRequest } from 'next/server'
import { csp, strictAdCsp } from '@/lib/csp'
import { FILES, getPage } from '@/lib/pages'

/**
 * Runs before every page. It reads only the path, never the query string:
 *  - unknown URLs are sent to a path no route matches, so they always get the ad-free 404 page;
 *  - ad pages get a fresh nonce and Google's strict CSP in report-only mode (nothing is blocked by it).
 */
export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname
  if (FILES.has(path)) return NextResponse.next()

  const page = getPage(path)
  if (!page) return NextResponse.rewrite(new URL('/_missing/page', req.url))
  if (!page.ads) return NextResponse.next()

  const nonce = btoa(crypto.randomUUID())
  const enforced = csp(nonce)
  const headers = new Headers(req.headers)
  headers.set('x-nonce', nonce)
  // Next.js reads the nonce from this request header and adds it to its own scripts. The browser never sees it.
  headers.set('content-security-policy', enforced)
  const res = NextResponse.next({ request: { headers } })
  res.headers.set('Content-Security-Policy', enforced)
  res.headers.set('Content-Security-Policy-Report-Only', strictAdCsp(nonce))
  return res
}

export const config = { matcher: ['/((?!_next/|_vercel/).*)'] }

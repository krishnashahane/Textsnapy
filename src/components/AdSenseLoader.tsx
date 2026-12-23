import { headers } from 'next/headers'
import { adsenseSrc } from '@/lib/ads'

/**
 * The AdSense loader (Auto ads). React hoists an async <script src> into <head> and de-duplicates it.
 * Render it only on pages in app/(ads); src/lib/pages.ts lists them and a test checks the two agree.
 * Reading the nonce makes these pages render per request, which a nonce-based CSP requires.
 */
export default async function AdSenseLoader() {
  if (!adsenseSrc) return null
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return <script async src={adsenseSrc} crossOrigin="anonymous" nonce={nonce} />
}

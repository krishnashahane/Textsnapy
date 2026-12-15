import { adsenseSrc } from '@/lib/ads'

/**
 * The AdSense loader (needed for Auto ads and manual units). React hoists an async <script src>
 * into <head> and de-duplicates it, so it loads once per page however often it is rendered.
 *
 * Rendered only by pages with substantial publisher content. It is deliberately left out of the
 * 404 page, the bare editor (/create), and contact/legal pages, so no ad can appear on an error
 * page, a thin page, or over the editor's controls.
 */
export default function AdSenseLoader() {
  if (!adsenseSrc) return null
  return <script async src={adsenseSrc} crossOrigin="anonymous" />
}

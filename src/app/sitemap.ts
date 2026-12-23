import type { MetadataRoute } from 'next'
import { PAGES } from '@/lib/pages'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(PAGES).map(([path, { updated }]) => ({
    url: absoluteUrl(path),
    lastModified: updated,
  }))
}

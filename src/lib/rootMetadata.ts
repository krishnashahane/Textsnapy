import type { Metadata, Viewport } from 'next'
import { ads, adsenseSrc } from './ads'
import { creator, site } from './site'

/** Defaults for both root layouts. Canonicals are set per page, so a page without one (the 404) never claims to be the homepage. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'TextSnapy – Free Text Match Cut Generator',
    template: '%s | TextSnapy',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: creator.name, url: '/about' }],
  creator: creator.name,
  publisher: site.name,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(adsenseSrc && { other: { 'google-adsense-account': ads.client } }),
}

export const rootViewport: Viewport = {
  themeColor: '#0e0d0c',
  colorScheme: 'dark',
}

import { absoluteUrl, creator, site } from './site'

/** Stable @ids let search engines join the site, its publisher and its creator into one entity across pages. */
const ids = { org: `${site.url}/#organization`, person: `${site.url}/#creator`, website: `${site.url}/#website`, app: `${site.url}/#app` }

export const personSchema = {
  '@type': 'Person',
  '@id': ids.person,
  name: creator.name,
  url: absoluteUrl('/about'),
  sameAs: creator.links.map((l) => l.href),
}

export const organizationSchema = {
  '@type': 'Organization',
  '@id': ids.org,
  name: site.name,
  url: absoluteUrl('/'),
  logo: { '@type': 'ImageObject', url: absoluteUrl('/logo-512.png'), width: 512, height: 512 },
  email: site.contactEmail,
  founder: personSchema,
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': ids.website,
  name: site.name,
  alternateName: ['Text Snapy', 'textsnapy.com'],
  url: absoluteUrl('/'),
  description: site.description,
  inLanguage: 'en',
  publisher: { '@id': ids.org },
  creator: { '@id': ids.person },
}

export const appSchema = {
  '@type': 'WebApplication',
  '@id': ids.app,
  name: site.name,
  url: absoluteUrl('/'),
  description: site.description,
  image: absoluteUrl('/opengraph-image'),
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any (web browser)',
  browserRequirements: 'Requires a modern browser with JavaScript and Canvas support.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': ids.org },
  creator: { '@id': ids.person },
}

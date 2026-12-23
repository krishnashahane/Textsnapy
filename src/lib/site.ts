const env = (v: string | undefined) => (v ?? '').trim()

const url = env(process.env.NEXT_PUBLIC_SITE_URL) || 'https://www.textsnapy.com'

export const site = {
  name: 'TextSnapy',
  url: url.replace(/\/+$/, ''),
  tagline: 'Create cinematic text match-cut videos in seconds.',
  description:
    'TextSnapy is a free text match cut generator. Type a line, lock one word in place and export an HD video for Reels, Shorts and TikTok. No sign-up or uploads.',
  contactEmail: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || 'developerkrishna17@gmail.com',
  legalUpdated: '23 December 2026',
  /** Bump when page content changes; feeds sitemap lastmod. */
  contentUpdated: '2026-12-23',
} as const

/** The person who made and runs the site. Shown in the footer, About page, guide bylines and structured data. */
export const creator = {
  name: 'Krishna Shahane',
  links: [
    { label: 'Instagram', href: 'https://www.instagram.com/urstrulylkrishna/' },
    { label: 'X', href: 'https://x.com/krishnashahane_' },
    { label: 'GitHub', href: 'https://github.com/krishnashahane' },
  ],
} as const

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '' : path}`

export const nav = [
  { href: '/create', label: 'Create' },
  { href: '/templates', label: 'Templates' },
  { href: '/examples', label: 'Examples' },
  { href: '/guides', label: 'Guides' },
  { href: '/faq', label: 'FAQ' },
] as const

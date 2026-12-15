/**
 * The site's AdSense publisher id. It is public (it appears in every ad request and in /ads.txt),
 * so it lives in code: a build without env vars must never drop the loader or the verification tag.
 * NEXT_PUBLIC_ADSENSE_CLIENT can still override it.
 */
export const DEFAULT_ADSENSE_CLIENT = 'ca-pub-3356106470952471'
const client = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '').trim() || DEFAULT_ADSENSE_CLIENT

export const ads = {
  enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === 'true' && /^ca-pub-\d{10,20}$/.test(client),
  client,
  slots: {
    article: (process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE ?? '').trim(),
  },
}

export type AdSlotName = keyof typeof ads.slots

/** Site-wide loader in <head>: needed for AdSense verification and Auto ads. */
export const adsenseSrc = /^ca-pub-\d{10,20}$/.test(client)
  ? `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`
  : ''

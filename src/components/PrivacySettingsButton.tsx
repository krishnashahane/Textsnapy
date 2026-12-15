'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    googlefc?: { callbackQueue?: (() => void)[]; showRevocationMessage?: () => void }
  }
}

const HASH = '#privacy-settings'

/** Queue Google's "change consent" message; it runs as soon as the consent tool is ready. */
function queueRevocation() {
  const fc = (window.googlefc = window.googlefc || {})
  fc.callbackQueue = fc.callbackQueue || []
  fc.callbackQueue.push(() => window.googlefc?.showRevocationMessage?.())
}

const pageHasConsentTool = () => !!document.querySelector('script[src*="adsbygoogle.js"]')

/**
 * Re-opens Google's consent message (AdSense Privacy & messaging, a Google-certified CMP) so
 * visitors in the EEA, UK and Switzerland can change or withdraw consent at any time.
 * Pages without ads don't load the consent tool, so there the button hops to the homepage,
 * which opens the message on arrival.
 */
export default function PrivacySettingsButton() {
  useEffect(() => {
    if (location.hash !== HASH || !pageHasConsentTool()) return
    history.replaceState(null, '', location.pathname + location.search)
    queueRevocation()
  }, [])

  const open = () => {
    if (pageHasConsentTool()) queueRevocation()
    // A full load on purpose: the footer persists across client navigations, so only a fresh page runs the effect above.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    else location.assign(`/${HASH}`)
  }

  return (
    <button type="button" className="link-button" onClick={open}>
      Privacy &amp; cookie settings
    </button>
  )
}

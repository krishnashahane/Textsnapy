'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

type TcfData = { gdprApplies?: boolean }
type FcCallback = (() => void) | Record<string, () => void>

declare global {
  interface Window {
    googlefc?: {
      callbackQueue?: { push: (cb: FcCallback) => unknown }
      showRevocationMessage?: () => void
    }
    __tcfapi?: (command: string, version: number, cb: (data: TcfData | null, success: boolean) => void) => void
  }
}

const HASH = '#privacy-settings'
/** How long to wait for Google's consent tool before telling a visitor that no message applies. */
const WAIT = 6000

/** Runs once Google's consent API is ready. Never runs if no message is published or it is blocked. */
function whenConsentReady(run: () => void) {
  const fc = (window.googlefc ??= {})
  const queue = (fc.callbackQueue ??= [] as FcCallback[])
  queue.push({ CONSENT_API_READY: run })
}

const reopen = () => whenConsentReady(() => window.googlefc?.showRevocationMessage?.())

/**
 * "Privacy & cookie settings". A plain link to the Cookie Policy, which becomes a button that re-opens
 * Google's consent message once Google confirms that one applies to this visitor. It is never a dead control.
 * The Cookie Policy links to /#privacy-settings, which opens the message on arrival.
 */
export default function PrivacySettingsButton() {
  const [applies, setApplies] = useState(false)

  useEffect(() => {
    if (!document.querySelector('script[src*="adsbygoogle.js"]')) return
    let live = true
    let wanted = location.hash === HASH
    if (wanted) history.replaceState(null, '', location.pathname + location.search)
    whenConsentReady(() =>
      window.__tcfapi?.('addEventListener', 0, (data, ok) => {
        if (!live) return
        const yes = ok && data?.gdprApplies === true
        setApplies(yes)
        if (yes && wanted) {
          wanted = false
          reopen()
        }
      }),
    )
    const timer = setTimeout(() => {
      if (live && wanted) location.replace('/cookies#no-message')
    }, WAIT)
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [])

  return applies ? (
    <button type="button" className="link-button" onClick={reopen}>
      Privacy &amp; cookie settings
    </button>
  ) : (
    <Link href="/cookies#your-choices">Privacy &amp; cookie settings</Link>
  )
}

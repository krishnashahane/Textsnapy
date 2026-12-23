import type { ReactNode } from 'react'
import { sans, serif } from '@/lib/uiFonts'
import Analytics from './Analytics'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import VercelAnalytics from './VercelAnalytics'

/** The document shared by both root layouts: app/(ads) and app/(site). */
export default function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  )
}

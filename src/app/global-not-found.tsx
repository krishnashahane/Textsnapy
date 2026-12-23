import type { Metadata } from 'next'
import Link from 'next/link'
import RootShell from '@/components/RootShell'
import { rootMetadata, rootViewport } from '@/lib/rootMetadata'
import './globals.css'

export const viewport = rootViewport
export const metadata: Metadata = {
  ...rootMetadata,
  title: 'Page not found | TextSnapy',
  robots: { index: false },
}

/** The 404 page. A complete document of its own: no ads, no canonical, and full page loads to every link. */
export default function GlobalNotFound() {
  return (
    <RootShell>
      <div className="container page narrow not-found">
        <h1>
          This page <em>cut</em> away.
        </h1>
        <p className="lede">Error 404. The link may be old or mistyped. Everything else is still where you left it.</p>
        <div className="hero__cta">
          <Link href="/create" className="btn btn--primary btn--lg">
            Open the editor
          </Link>
          <Link href="/" className="btn btn--ghost btn--lg">
            Go home
          </Link>
          <Link href="/guides" className="btn btn--ghost btn--lg">
            Read the guides
          </Link>
        </div>
      </div>
    </RootShell>
  )
}

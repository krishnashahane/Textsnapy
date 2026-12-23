import type { ReactNode } from 'react'
import RootShell from '@/components/RootShell'
import { rootMetadata, rootViewport } from '@/lib/rootMetadata'
import '../globals.css'

export const metadata = rootMetadata
export const viewport = rootViewport

/**
 * Root layout for pages that may show ads. It is separate from (site) on purpose: Next.js does a full
 * page load between root layouts, so the ad script can never follow a visitor onto an ad-free page.
 */
export default function AdsRootLayout({ children }: { children: ReactNode }) {
  return <RootShell>{children}</RootShell>
}

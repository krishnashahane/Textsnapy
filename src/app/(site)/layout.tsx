import type { ReactNode } from 'react'
import RootShell from '@/components/RootShell'
import { rootMetadata, rootViewport } from '@/lib/rootMetadata'
import '../globals.css'

export const metadata = rootMetadata
export const viewport = rootViewport

/** Root layout for pages that never show ads: the editor, contact, legal pages and the 404. See (ads)/layout.tsx. */
export default function SiteRootLayout({ children }: { children: ReactNode }) {
  return <RootShell>{children}</RootShell>
}

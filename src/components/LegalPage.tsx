import type { ReactNode } from 'react'
import Breadcrumbs from './Breadcrumbs'
import { formatDate, getPage } from '@/lib/pages'

export default function LegalPage({
  title,
  path,
  children,
  updated = true,
}: {
  title: string
  path: string
  children: ReactNode
  updated?: boolean
}) {
  const page = getPage(path)
  return (
    <div className="container page narrow">
      <Breadcrumbs items={[{ href: path, label: title }]} />
      <article className="prose">
        <header className="page-head">
          <h1>{title}</h1>
          {updated && page && <p className="muted small">Last updated {formatDate(page.updated)}</p>}
        </header>
        {children}
      </article>
    </div>
  )
}

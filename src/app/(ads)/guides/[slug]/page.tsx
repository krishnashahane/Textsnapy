import AdSenseLoader from '@/components/AdSenseLoader'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumbs from '@/components/Breadcrumbs'
import CtaBand from '@/components/CtaBand'
import JsonLd from '@/components/JsonLd'
import { GUIDE_MAP, GUIDES } from '@/content/guides'
import { GUIDE_EVIDENCE } from '@/content/evidence'
import { GUIDE_MORE } from '@/content/more'
import { pageMeta } from '@/lib/meta'
import { formatDate, getPage } from '@/lib/pages'
import { organizationSchema, personSchema } from '@/lib/schema'
import { absoluteUrl, creator } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>) {
  const g = GUIDE_MAP.get((await params).slug)
  if (!g) return {}
  return pageMeta({
    title: g.title,
    description: g.description,
    path: `/guides/${g.slug}`,
  })
}

export default async function GuidePage({ params }: PageProps<'/guides/[slug]'>) {
  const g = GUIDE_MAP.get((await params).slug)
  if (!g) notFound()
  const updated = getPage(`/guides/${g.slug}`)?.updated ?? g.published
  const i = GUIDES.indexOf(g)
  const next = GUIDES[(i + 1) % GUIDES.length]
  return (
    <>
      <AdSenseLoader />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: g.title,
          description: g.description,
          datePublished: g.published,
          dateModified: updated,
          mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`),
          image: absoluteUrl('/opengraph-image'),
          author: personSchema,
          publisher: organizationSchema,
        }}
      />
      <div className="container page narrow">
        <Breadcrumbs
          items={[
            { href: '/guides', label: 'Guides' },
            { href: `/guides/${g.slug}`, label: g.short },
          ]}
        />
        <article className="prose">
          <header className="page-head">
            <h1>{g.title}</h1>
            <p className="lede">{g.description}</p>
            <p className="muted small">
              By <Link href="/about">{creator.name}</Link> · <time dateTime={g.published}>{formatDate(g.published)}</time>
              {updated !== g.published && (
                <>
                  {' '}
                  · Updated <time dateTime={updated}>{formatDate(updated)}</time>
                </>
              )}{' '}
              · {g.minutes} min read
            </p>
          </header>
          {g.body}
          {GUIDE_EVIDENCE[g.slug] && (
            <section>
              <h2>{GUIDE_EVIDENCE[g.slug]!.h}</h2>
              {GUIDE_EVIDENCE[g.slug]!.body}
            </section>
          )}
          {(GUIDE_MORE[g.slug] ?? []).map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.body}
            </section>
          ))}
        </article>
        {next && next !== g && (
          <nav className="next-guide" aria-label="Next guide">
            <span className="muted small">Next guide</span>
            <Link href={`/guides/${next.slug}`}>{next.title}</Link>
          </nav>
        )}
      </div>
      <CtaBand />
    </>
  )
}

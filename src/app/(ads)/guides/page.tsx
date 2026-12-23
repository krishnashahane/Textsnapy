import AdSenseLoader from '@/components/AdSenseLoader'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { GUIDES } from '@/content/guides'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta({
  title: 'Guides – Text Match Cuts & Kinetic Typography',
  description:
    'Tutorials and explainers on text match cuts: what they are, how to make one, how the effect works, ideas for using it and how to post to Reels, Shorts and TikTok.',
  path: '/guides',
})

export default function GuidesPage() {
  return (
    <>
      <AdSenseLoader />
      <div className="container page narrow">
        <Breadcrumbs items={[{ href: '/guides', label: 'Guides' }]} />
        <header className="page-head">
          <h1>Guides</h1>
          <p className="lede">Short, practical reading on the text match cut – from the idea behind it to getting it onto your feed.</p>
        </header>
        <ol className="guide-list">
          {GUIDES.map((g, i) => (
            <li key={g.slug}>
              <span className="guide-list__n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>
                  <Link href={`/guides/${g.slug}`}>{g.title}</Link>
                </h2>
                <p>{g.description}</p>
                <p className="muted small">{g.minutes} min read</p>
              </div>
            </li>
          ))}
        </ol>
        <section className="prose section">
          <h2>Where to start</h2>
          <p>
            New to the effect? Begin with <Link href="/guides/what-is-a-text-match-cut">what a text match cut is</Link>, then follow
            the <Link href="/guides/how-to-make-a-text-match-cut">step-by-step tutorial</Link> to make your first one. If you already
            know the basics, the <Link href="/guides/text-match-cut-ideas">ideas guide</Link> and the{' '}
            <Link href="/guides/reels-shorts-tiktok-workflow">posting workflow</Link> are the most practical next reads. The{' '}
            <Link href="/guides/how-text-match-cuts-work">technical explainer</Link> is for anyone curious about how a browser renders
            and encodes video without uploading anything, and the{' '}
            <Link href="/guides/cuts-per-second-frame-rate">frame rate guide</Link> shows which cut speeds stay perfectly even.
          </p>
          <p>
            Every guide is written from hands-on use of the editor and is updated when the tool changes. If something is unclear or
            out of date, <Link href="/contact">let us know</Link>.
          </p>
        </section>
      </div>
    </>
  )
}

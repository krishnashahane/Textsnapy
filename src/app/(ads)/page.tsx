import AdSenseLoader from '@/components/AdSenseLoader'
import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import EditorLoader from '@/components/EditorLoader'
import HeroStage from '@/components/HeroStage'
import JsonLd from '@/components/JsonLd'
import TemplateGrid from '@/components/TemplateGrid'
import { HOME_FIXES, HOME_TIPS } from '@/content/more'
import { TOOLS } from '@/content/tools'
import { pageMeta } from '@/lib/meta'
import { appSchema, organizationSchema, websiteSchema } from '@/lib/schema'
import { site } from '@/lib/site'
import { firstSentence } from '@/lib/text'

export const metadata = pageMeta({
  title: 'TextSnapy – Free Text Match Cut Generator for Reels, Shorts & TikTok',
  absoluteTitle: true,
  description: site.description,
  path: '/',
})

const steps = [
  {
    n: '1',
    h: 'Write a line',
    p: 'A hook, a quote, a product name. Your words become the background of every cut.',
  },
  {
    n: '2',
    h: 'Lock one word',
    p: 'Tap the word that matters. It stays pinned to the same pixel while everything else changes.',
  },
  {
    n: '3',
    h: 'Choose a style',
    p: 'Fifteen original looks – from archive paper to neon HUD – each fully adjustable.',
  },
  {
    n: '4',
    h: 'Export & post',
    p: 'Render an HD MP4 on your own device and send it straight to Reels, Shorts or TikTok.',
  },
]

const uses = [
  {
    h: 'Hooks that stop the scroll',
    p: 'One word, repeated across twenty pages in two seconds, says “this matters” before a viewer can swipe.',
  },
  {
    h: 'Series intros',
    p: 'Save a look as a link and reuse it every episode. Change the word, keep the identity.',
  },
  {
    h: 'Explainers & lessons',
    p: 'Introduce the key term of a lesson – “inflation”, “recursion” – so it sticks.',
  },
  {
    h: 'Launches & teasers',
    p: 'Let a product name or date hold still while the world moves around it.',
  },
]

export default function Home() {
  return (
    <>
      <AdSenseLoader />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [websiteSchema, organizationSchema, appSchema],
        }}
      />
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__inner">
            <p className="hero__eyebrow">TextSnapy – the free text match cut generator</p>
            <h1 className="hero__title">
              One word holds still.
              <br />
              <em>Everything else cuts.</em>
            </h1>
            <p className="hero__lede">
              {site.tagline} Type a line, lock the word that matters and export an HD video for Reels, Shorts or TikTok – no
              account, nothing uploaded.
            </p>
            <div className="hero__cta">
              <a href="#editor" className="btn btn--primary btn--lg">
                Start creating
              </a>
              <Link href="/examples" className="btn btn--ghost btn--lg">
                See examples
              </Link>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="section section--editor" aria-label="Editor">
        <div className="container">
          <EditorLoader />
        </div>
      </section>

      <section className="section" aria-labelledby="styles-h">
        <div className="container">
          <div className="section__head">
            <h2 id="styles-h">Fifteen styles to start from</h2>
            <p>
              Choose one to open it in the editor, then change the font, colours, rhythm and sound to make it yours.
            </p>
          </div>
          <TemplateGrid limit={8} />
          <p className="section__more">
            <Link href="/templates" className="link-arrow">
              Browse all fifteen styles
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="how-h">
        <div className="container">
          <div className="section__head">
            <h2 id="how-h">How it works</h2>
            <p>From blank page to finished clip in about thirty seconds.</p>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="steps__n">{s.n}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="tips-h">
        <div className="container">
          <div className="section__head">
            <h2 id="tips-h">Four habits of match cuts that land</h2>
            <p>
              The effect is simple; doing it well comes down to a few choices. These are the ones that make the biggest
              difference. The <Link href="/guides/how-to-make-a-text-match-cut">step-by-step tutorial</Link> goes deeper.
            </p>
          </div>
          <dl className="uses uses--grid">
            {HOME_TIPS.map((t) => (
              <div key={t.h}>
                <dt>{t.h}</dt>
                <dd>{t.p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="use-h">
        <div className="container split">
          <div>
            <h2 id="use-h">What creators use it for</h2>
            <p className="muted">A match cut is punctuation, not prose. It works best at the moments you want remembered.</p>
          </div>
          <dl className="uses">
            {uses.map((u) => (
              <div key={u.h}>
                <dt>{u.h}</dt>
                <dd>{u.p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="about-h">
        <div className="container prose-cols">
          <div>
            <h2 id="about-h">What is a text match cut?</h2>
            <p>
              In film, a match cut joins two shots that share a shape or movement, so the change of scene feels seamless. A text
              match cut applies that idea to typography: one word sits in exactly the same place on every frame, while the page,
              font and surrounding sentences change several times a second.
            </p>
            <p>
              Because the eye is drawn to the only thing that doesn’t move, the focal word lands with unusual force. That is why
              the effect has become a staple opener on short-form video.{' '}
              <Link href="/guides/what-is-a-text-match-cut">Read the full explainer</Link>.
            </p>
          </div>
          <div>
            <h2>Private by design</h2>
            <p>
              Most video tools upload your project to render it. TextSnapy doesn’t. Every frame is drawn on a canvas in your
              browser and encoded with your device’s own video encoder, so your words stay on your device and exports don’t wait
              in a queue.
            </p>
            <p>
              Your latest design is saved locally so a refresh never loses work. <Link href="/privacy">How we handle data</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="hand-h">
        <div className="container split">
          <div>
            <h2 id="hand-h">Not right yet? Quick fixes</h2>
            <p className="muted">
              In a timeline editor, ten seconds at ten cuts per second means a hundred text layers, all lined up by hand. Here the
              word is measured and anchored for you, so trying another font or pace takes a second.
            </p>
          </div>
          <dl className="uses">
            {HOME_FIXES.map((f) => (
              <div key={f.h}>
                <dt>{f.h}</dt>
                <dd>{f.p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="tools-h">
        <div className="container">
          <div className="section__head">
            <h2 id="tools-h">Made for the way you post</h2>
          </div>
          <ul className="link-grid">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link href={`/${t.slug}`}>
                  <strong>{t.title}</strong>
                  <span>{firstSentence(t.lede)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--rule" aria-labelledby="faq-h">
        <div className="container narrow">
          <h2 id="faq-h" className="h2-gap">Before you start</h2>
          <p>
            Clips run from 2 to 15 seconds, and you can switch off the small credit in the corner before you export. The{' '}
            <Link href="/faq">FAQ</Link> covers file formats, phones, commercial use and music. If something isn’t working, use the{' '}
            <Link href="/contact">contact page</Link>.
          </p>
        </div>
      </section>

      <CtaBand href="#editor" label="Make yours now" />
    </>
  )
}

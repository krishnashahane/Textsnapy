import AdSenseLoader from '@/components/AdSenseLoader'
import Link from 'next/link'
import CreatorLinks from '@/components/CreatorLinks'
import JsonLd from '@/components/JsonLd'
import LegalPage from '@/components/LegalPage'
import { pageMeta } from '@/lib/meta'
import { organizationSchema } from '@/lib/schema'
import { absoluteUrl, creator, site } from '@/lib/site'

export const metadata = pageMeta({
  title: 'About TextSnapy',
  description:
    'TextSnapy is a free text match cut generator created by Krishna Shahane. Why it exists, how it is built, how it is funded and who to contact.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <LegalPage title="About TextSnapy" path="/about" updated={false}>
      <AdSenseLoader />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About TextSnapy',
          url: absoluteUrl('/about'),
          mainEntity: organizationSchema,
        }}
      />
      <p className="lede">
        TextSnapy is a small, independent web tool for making text match-cut videos. It does one effect, and tries to do it
        properly.
      </p>
      <h2>Why it exists</h2>
      <p>
        The text match cut is a simple idea that is surprisingly tedious to build by hand: dozens of text layers, each aligned to
        the pixel. Many online generators that automate it ask for an account, upload your text to a server or lock exports behind
        a watermark. TextSnapy was built to be the opposite – open the page, type, export.
      </p>
      <h2>Who created TextSnapy</h2>
      <p>
        TextSnapy was created by <strong>{creator.name}</strong>, an independent developer who designs, writes and maintains it
        after getting tired of aligning text layers by hand. There is no company behind it and no investors to answer to, which is
        why the priorities are simple: the tool should be fast, private and free to use. Every template, guide and line of copy on
        the site was written for TextSnapy.
      </p>
      <p>Follow {creator.name}:</p>
      <CreatorLinks />
      <h2>What you’ll find here</h2>
      <ul>
        <li>
          <Link href="/create">The editor</Link> – type a line, lock a word, choose one of fifteen styles and export an HD video.
        </li>
        <li>
          <Link href="/templates">Templates</Link> and <Link href="/examples">examples</Link> – every style in motion, with
          before-and-after demos you can remix.
        </li>
        <li>
          <Link href="/guides">Guides</Link> – practical articles, with screenshots and measured exports, on making, pacing and
          posting text match cuts.
        </li>
        <li>
          Tool pages for specific jobs, such as the <Link href="/newspaper-text-effect">newspaper text effect</Link> and{' '}
          <Link href="/text-effect-for-reels">text effects for Reels and Shorts</Link>.
        </li>
      </ul>
      <h2>How it’s built</h2>
      <p>
        Everything runs in your browser. Frames are drawn with the Canvas API, encoded with the WebCodecs API and packaged into a
        video file with the open-source Mediabunny library. Typefaces are open-licensed Google Fonts served from this site, and
        cut sounds are synthesised with the Web Audio API. There is no server-side processing of your content. You can read more
        in <Link href="/guides/how-text-match-cuts-work">how text match cuts work</Link>.
      </p>
      <h2>How it’s funded</h2>
      <p>
        TextSnapy is free to use. Hosting and development are covered by advertising served through Google AdSense. Ads are never
        disguised as buttons or editor controls, and the tool stays fully usable with an ad blocker. If optional paid features are
        ever introduced, the core generator will stay free.
      </p>
      <h2>How guides are written</h2>
      <p>
        Guides are written from hands-on use of the editor. Screenshots come from the editor itself, and any export time or file
        size we quote was measured, with the date and computer given beside it. Where a platform’s rules or specifications matter,
        we point you to its own help pages rather than repeating details that change. When the tool changes, the guides are
        updated with it, and each guide shows the date of its latest revision. If you spot an error, please tell us – corrections
        are made quickly.
      </p>
      <h2>Principles</h2>
      <ul>
        <li>No account required, ever, for making and exporting videos.</li>
        <li>Your text stays on your device.</li>
        <li>No dark patterns: the credit on exports is optional and clearly switchable.</li>
        <li>Original templates and copy – nothing copied from other tools.</li>
        <li>Accessible by default: keyboard-friendly controls, readable contrast and reduced motion respected in previews.</li>
      </ul>
      <h2>Contact</h2>
      <p>
        Bug reports, feature ideas and questions are welcome at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        See the <Link href="/contact">contact page</Link> for what to include.
      </p>
    </LegalPage>
  )
}

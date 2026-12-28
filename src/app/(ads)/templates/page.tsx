import AdSenseLoader from '@/components/AdSenseLoader'
import Breadcrumbs from '@/components/Breadcrumbs'
import TemplateGrid from '@/components/TemplateGrid'
import { FONTS } from '@/engine/fonts'
import { TEMPLATES, templateSettings } from '@/engine/templates'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta({
  title: 'Text Effect Templates – 15 Match Cut Styles',
  description:
    'Fifteen free text effect templates: documentary, newspaper, finance, cinematic and more. Preview each style, then customise it and export an HD video.',
  path: '/templates',
})

export default function TemplatesPage() {
  return (
    <>
      <AdSenseLoader />
      <div className="container page">
        <Breadcrumbs items={[{ href: '/templates', label: 'Templates' }]} />
        <header className="page-head">
          <h1>Templates</h1>
          <p className="lede">
            Fifteen original styles, each a complete starting point: typefaces, layout, colour, rhythm and sound. Pick one, then
            change anything. Hover or focus a card to see it move; open it to remix it with your own words.
          </p>
        </header>
        <TemplateGrid />
        <section className="prose narrow section">
          <h2>How styles work</h2>
          <p>
            A style sets defaults – it never locks anything. When you switch styles in the editor, your text and focal word are kept
            and only the look changes. Use <em>Reset style</em> to return to a style’s defaults after experimenting, and{' '}
            <em>Copy shareable link</em> to save your customised version as a URL you can reopen or send to a collaborator.
          </p>
          <h2>Choosing one</h2>
          <p>
            Match the style to the tone of what follows, not just the topic. A finance video about a scam might suit Mystery better
            than Finance; a gentle product launch might suit Aesthetic better than Luxury. When in doubt, Minimal never fights with
            your content.
          </p>
          <h2>What you can change in every style</h2>
          <ul>
            <li>
              <strong>Type:</strong> ten open-licensed typefaces, from typewriter and monospace to condensed display faces and
              classic serifs, plus size, weight, letter spacing, line height and case.
            </li>
            <li>
              <strong>Colour:</strong> background, text, accent and focal-word colours, with an optional colour cycle on each cut.
            </li>
            <li>
              <strong>Layout:</strong> full page, newspaper columns or social captions, on a solid, paper, vignette or grain
              background.
            </li>
            <li>
              <strong>Highlight:</strong> marker, box, underline, ink, inverted or none, so the focal word can be loud or subtle.
            </li>
            <li>
              <strong>Motion:</strong> cuts per second, duration, zoom, blur and a hard cut, flash, punch, shake or dip transition.
            </li>
            <li>
              <strong>Sound:</strong> a tick, click, thump or typewriter sound on every cut, generated in your browser, or none.
            </li>
          </ul>
          <h2>Every style’s starting settings</h2>
          <p>
            These are the exact values each style loads with, taken from the editor. Use them to compare pace at a glance, or to
            rebuild a look in another video editor.
          </p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Default settings by style">
            <table>
              <caption>Default settings by style</caption>
              <thead>
                <tr>
                  <th scope="col">Style</th>
                  <th scope="col">Main font</th>
                  <th scope="col">Cuts per second</th>
                  <th scope="col">Length</th>
                  <th scope="col">Zoom</th>
                  <th scope="col">Transition</th>
                </tr>
              </thead>
              <tbody>
                {TEMPLATES.map((t) => {
                  const s = templateSettings(t.id)
                  return (
                    <tr key={t.id}>
                      <td>{t.name}</td>
                      <td>{FONTS[s.font].label}</td>
                      <td>{s.cps}</td>
                      <td>{s.duration} s</td>
                      <td>{Math.round(s.zoom * 100)}%</td>
                      <td>{s.transition === 'cut' ? 'Hard cut' : s.transition[0]?.toUpperCase() + s.transition.slice(1)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <h2>Styles grouped by mood</h2>
          <p>
            <strong>Serious and researched:</strong> Documentary, Newspaper and Mystery use paper, type and slow pacing to suggest
            evidence. <strong>Urgent and current:</strong> Breaking news, Finance and Sports use bold type, strong colour and quicker
            cuts. <strong>Polished and premium:</strong> Luxury and Cinematic slow everything down and lean on serif type and
            dark backgrounds. <strong>Loud and intense:</strong> Dramatic and Motivation use heavy capitals, with a shake or a punch on
            every cut. <strong>Playful and social:</strong> Meme, Gaming, Social captions and Aesthetic borrow from the visual
            language of the feed. <strong>Neutral:</strong> Minimal stays out of the way and suits almost any subject.
          </p>
          <h2>Original by design</h2>
          <p>
            Every style was designed for TextSnapy. None imitates the masthead, logo or layout of a real publication, broadcaster or
            brand, and the filler copy behind your words is written for each style rather than copied from real articles. That keeps
            your videos clear of anyone else’s trademarks, and it’s worth keeping in mind when you customise a style yourself.
          </p>
        </section>
      </div>
    </>
  )
}

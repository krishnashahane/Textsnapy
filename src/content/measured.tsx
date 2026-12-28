import Link from 'next/link'
import type { Guide } from './guides'
import { framesPerCut } from '@/engine/timing'

/* Guides whose figures are worked out from TextSnapy's own code, so they stay right if the code changes. */

const RATES = Array.from({ length: 14 }, (_, i) => i + 2)

const frames = (cps: number, fps: number) => {
  const f = framesPerCut(cps, fps)
  return f.length === 1 ? `${f[0]} (even)` : f.join(' or ')
}

export const MEASURED_GUIDES: Guide[] = [
  {
    slug: 'cuts-per-second-frame-rate',
    short: 'Cut rate vs. frame rate',
    title: 'Cuts per Second vs. Frame Rate: Which Speeds Stay Even',
    description:
      'Some cut speeds cannot divide evenly into 30 fps, so pages are held for unequal times. A table of every rate from 2 to 15, and what to do about it.',
    published: '2026-12-23',
    minutes: 4,
    body: (
      <>
        <p>
          A video can only change picture on a frame. At 30 frames per second, a match cut running at 10 cuts per second shows
          every page for exactly 3 frames. At 8 cuts per second each page would need 3.75 frames, which doesn’t exist, so some
          pages last 3 frames and others last 4. The clip still has the right number of cuts, but the spacing between them is
          slightly irregular.
        </p>
        <h2>Every cut rate, worked out</h2>
        <p>
          This table uses the same timing rule as the TextSnapy exporter, for every value on the <em>Cuts per second</em> slider.
          “Even” means every page is held for the same number of frames.
        </p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Frames each page is held for">
          <table>
            <caption>Frames each page is held for</caption>
            <thead>
              <tr>
                <th scope="col">Cuts per second</th>
                <th scope="col">At 30 fps</th>
                <th scope="col">At 60 fps</th>
              </tr>
            </thead>
            <tbody>
              {RATES.map((c) => (
                <tr key={c}>
                  <td>{c}</td>
                  <td>{frames(c, 30)}</td>
                  <td>{frames(c, 60)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2>What the table tells you</h2>
        <ul>
          <li>
            <strong>At 30 fps, six rates are even:</strong> 2, 3, 5, 6, 10 and 15.
          </li>
          <li>
            <strong>At 60 fps, 4 and 12 become even too.</strong> If you want 12 cuts per second, 60 fps makes a real difference to
            the rhythm: every page gets 5 frames instead of a mix of 2 and 3.
          </li>
          <li>
            <strong>7, 8, 9, 11, 13 and 14 are uneven at both.</strong> Exporting at 60 fps still helps, because the difference
            between a long page and a short one is always one frame, and a frame at 60 fps lasts half as long.
          </li>
        </ul>
        <h2>When unevenness matters</h2>
        <p>
          The size of the error compared with the page is what counts. At 7 cuts per second and 30 fps, pages last 4 or 5 frames,
          so the longer ones are a quarter longer. At 13 cuts per second they last 2 or 3 frames, so the longer ones last half as
          long again. The faster the cut, the more a single frame matters.
        </p>
        <p>
          It matters most when the cuts are meant to feel mechanical: a steady tick on every page, or a clip laid over a strict
          drum pattern. It matters least with a slow documentary pace, a dip transition that softens each change, or no cut sound.
        </p>
        <h2>A quick way to choose</h2>
        <ol>
          <li>Decide on the mood first: slow, energetic or frantic.</li>
          <li>Pick the nearest even rate: 5 or 6 for slow, 10 for energetic, 12 at 60 fps or 15 for frantic.</li>
          <li>
            If you are matching music, use the tempo table in the{' '}
            <Link href="/kinetic-typography-generator">kinetic typography guide</Link>. Landing on the beat matters more than an even
            frame count.
          </li>
          <li>Watch the export once with sound on. If the ticks sound steady to you, they are steady enough.</li>
        </ol>
        <h2>The same rule in other editors</h2>
        <p>
          This isn’t specific to TextSnapy. In any timeline editor, divide the frame rate by the cut rate. If the answer is a whole
          number, trim every clip to that many frames. If it isn’t, alternate between the two nearest whole numbers. For film-style 24
          fps projects the even rates are 2, 3, 4, 6, 8 and 12, which is why 8 cuts per second is awkward at 30 fps but works neatly at
          24.
        </p>
      </>
    ),
  },
]

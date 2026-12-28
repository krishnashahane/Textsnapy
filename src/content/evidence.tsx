import type { ReactNode } from 'react'
import Shot from '@/components/Shot'
import ToolDemo from '@/components/ToolDemo'

/*
 * First-hand material: editor screenshots, frames from real exports and measurements.
 * Every number here was measured on 23 December 2026 by exporting through the editor's own
 * Export button. If the renderer or export settings change, measure again before editing.
 */

const Setup = () => (
  <p className="muted small">
    Measured on 23 December 2026 with Chrome 159 on a Mac with an Apple M5 chip. Clips are five seconds long. Times are the middle
    of three exports. Your device will give different times; file sizes should be close.
  </p>
)

const Table = ({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) => (
  <div className="table-wrap" tabIndex={0} role="region" aria-label={caption}>
    <table>
      <caption>{caption}</caption>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first}>
            <th scope="row">{first}</th>
            {rest.map((c, i) => (
              <td key={i}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export const GUIDE_EVIDENCE: Record<string, { h: string; body: ReactNode }> = {
  'what-is-a-text-match-cut': {
    h: 'Four consecutive cuts, side by side',
    body: (
      <>
        <p>
          The effect is easier to understand when you stop it. These four frames come from one exported video, one from each of
          four cuts in a row. In motion they pass in just over half a second.
        </p>
        <Shot
          src="four-cuts"
          w={1660}
          h={711}
          wide
          alt="Four newspaper-style frames in a row. The word “river” is in the same place in each, while the headlines and columns around it differ."
        >
          Frames from cuts 8 to 11 of a Newspaper export at 7 cuts per second. The word “river” keeps its position; every column
          and headline changes.
        </Shot>
        <p>
          Look at the words touching “river”. They are different each time, and so is the typeface beside it, yet the word itself
          keeps the same font, size and highlight. It does grow very slightly from left to right: that is the slow zoom, which is
          centred on the word so that it never slides.
        </p>
      </>
    ),
  },
  'how-to-make-a-text-match-cut': {
    h: 'A worked example, with screenshots',
    body: (
      <>
        <p>
          Here are the steps above applied to one line: “The library kept every map, but only one of them showed the river.” The
          screenshots are from the editor, with nothing mocked up.
        </p>
        <Shot
          src="editor-write"
          w={1218}
          h={1071}
          alt="The “Write your line” panel with the sentence typed in and the word “river” selected."
        >
          The line, with “river” locked. It is the last word and the one the sentence builds towards.
        </Shot>
        <Shot
          src="editor-style"
          w={1218}
          h={481}
          alt="The “Pick a style” panel showing all the style buttons, with Newspaper selected."
        >
          Newspaper, chosen because the line reads like the opening of a report.
        </Shot>
        <Shot
          src="editor-motion"
          w={1218}
          h={1399}
          alt="The Motion tab with controls for cuts per second, duration, zoom, motion speed, background blur and transition."
        >
          The Motion tab: 7 cuts per second for 5 seconds, 30% zoom, no blur and a hard cut.
        </Shot>
        <Shot
          src="editor-export"
          w={1218}
          h={1658}
          alt="The Export panel after a finished export, with a video preview and the Download MP4 button."
        >
          The finished export: a 1080×1920 MP4 of 4.5 MB, ready in 2.0 seconds on the computer used for this guide.
        </Shot>
      </>
    ),
  },
  'how-text-match-cuts-work': {
    h: 'What export speed and file size look like in practice',
    body: (
      <>
        <p>We exported the same sentence in four styles at 9:16, changing only the resolution and frame rate.</p>
        <Table
          caption="Export time and file size for a five-second vertical clip"
          head={['Style', '720p, 30 fps', '1080p, 30 fps', '1080p, 60 fps']}
          rows={[
            ['Newspaper', '1.3 s · 2.1 MB', '1.5 s · 4.6 MB', '1.9 s · 6.9 MB'],
            ['Documentary', '0.8 s · 2.1 MB', '1.1 s · 4.7 MB', '1.6 s · 6.9 MB'],
            ['Cinematic', '0.7 s · 1.9 MB', '0.8 s · 3.4 MB', '1.3 s · 6.4 MB'],
            ['Social captions', '0.6 s · 0.5 MB', '0.7 s · 0.7 MB', '1.3 s · 1.3 MB'],
          ]}
        />
        <Setup />
        <p>
          The amount of text matters more than anything else for file size. Social captions shows only a few words on a flat
          background, so its 1080p file is about a sixth of the size of Newspaper, which redraws a full page on every cut. Moving
          to 60 fps adds roughly half to nearly double the size, because there are twice as many frames to store.
        </p>
        <p>
          Blur used to be the slow part. An earlier version blurred each word separately, and a blurred Cinematic clip took about
          13 seconds to export on this same computer. The renderer now draws all the text for a cut first and blurs it once, which
          brought that clip under one second with no visible change to the picture.
        </p>
      </>
    ),
  },
  'text-match-cut-ideas': {
    h: 'Three of these ideas, running',
    body: (
      <ToolDemo
        embedded
        demo={{
          title: '',
          intro: 'Each uses its style’s default settings, so opening the style from the list above gives you the same look.',
          items: [
            {
              name: 'Key-term opener',
              caption: 'Minimal, with the lesson’s main term locked.',
              template: 'minimal',
              text: 'Plants turn light into food through a process called photosynthesis.',
              focus: 'photosynthesis',
            },
            {
              name: 'Number of the day',
              caption: 'Finance, with a single figure in green.',
              template: 'finance',
              text: 'Save $5 a day and you will have put away $1,825 by this time next year.',
              focus: '$1,825',
            },
            {
              name: 'Product name teaser',
              caption: 'Luxury, with the name on its own.',
              template: 'luxury',
              text: 'Made slowly, finished by hand, and arriving this spring. This is Aurora.',
              focus: 'Aurora',
            },
          ],
        }}
      />
    ),
  },
  'reels-shorts-tiktok-workflow': {
    h: 'What is inside the exported file',
    body: (
      <>
        <p>
          If an app or editor rejects a video, the first thing to check is the format. We exported the same five-second Newspaper
          clip in all three shapes and read the details back from the files.
        </p>
        <Table
          caption="Contents of a 1080p, 30 fps export from Chrome"
          head={['Shape', 'Pixels', 'Video', 'Average bitrate', 'File size']}
          rows={[
            ['9:16', '1080×1920', 'H.264, 30 fps', '7.3 Mbps', '4.6 MB'],
            ['1:1', '1080×1080', 'H.264, 30 fps', '4.1 Mbps', '2.6 MB'],
            ['16:9', '1920×1080', 'H.264, 30 fps', '7.3 Mbps', '4.6 MB'],
          ]}
        />
        <p>All three have AAC stereo sound at 48 kHz, because the cut sound was switched on.</p>
        <Setup />
        <p>
          We have not measured what each platform does to the file after upload. They all compress video again, so check the
          posted version on a phone before you share it widely.
        </p>
      </>
    ),
  },
  'cuts-per-second-frame-rate': {
    h: 'See the difference in speed',
    body: (
      <ToolDemo
        embedded
        demo={{
          title: '',
          intro: 'The same Newspaper page at three of the even rates. Only the cut rate changes.',
          text: 'The library kept every map, but only one of them showed the river.',
          focus: 'river',
          items: [5, 10, 15].map((cps) => ({
            name: `${cps} cuts per second`,
            caption: `Each page lasts ${30 / cps} frames at 30 fps.`,
            template: 'newspaper',
            overrides: { cps },
          })),
        }}
      />
    ),
  },
}

export const TOOL_EVIDENCE: Record<string, { h: string; body: ReactNode }> = {
  'text-effect-for-reels': {
    h: 'How big can the word be? Limits by font',
    body: (
      <>
        <p>
          A 9:16 frame is narrow, so long words run out of room. We measured the largest <em>Size</em> setting at which the
          14-letter word “photosynthesis” still fits across a Reel, including its highlight.
        </p>
        <Table
          caption="Largest Size setting that fits “photosynthesis” in 9:16"
          head={['Font', 'Largest Size']}
          rows={[
            ['Anton, Bebas Neue', '2.00 (the maximum)'],
            ['Cormorant Garamond, Instrument Serif', '2.00 (the maximum)'],
            ['Playfair Display', '1.80'],
            ['Inter, Space Grotesk', '1.70'],
            ['Special Elite', '1.60'],
            ['Archivo Black', '1.55'],
            ['IBM Plex Mono', '1.50'],
          ]}
        />
        <p>
          An eight-letter word such as “business” fits at the maximum in every font. These limits are for lowercase text with{' '}
          <em>Zoom</em> at zero and letter spacing at normal. Zoom enlarges the word as the clip plays – 30% zoom ends about a
          fifth larger – and capitals are wider, so leave more room if you use either.
        </p>
      </>
    ),
  },
}

'use client'

import { useState } from 'react'
import type { Demo } from '@/content/demos'
import TemplatePoster from './TemplatePoster'

/** Live demos drawn by the editor's own engine. Each starts when scrolled into view and stays still under reduced motion. */
export default function ToolDemo({ demo, embedded = false }: { demo: Demo; embedded?: boolean }) {
  const [playing, setPlaying] = useState(true)
  // Embedded demos sit under a heading the article already provides.
  const Tag = embedded ? 'div' : 'section'
  return (
    <Tag className={embedded ? 'demo demo--embedded' : 'demo'} aria-labelledby={embedded ? undefined : 'demo-h'}>
      <div className="demo__head">
        {!embedded && <h2 id="demo-h">{demo.title}</h2>}
        <button type="button" className="hero-stage__toggle" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause demos' : 'Play demos'}
        </button>
      </div>
      <p>{demo.intro}</p>
      <div className={`demo__grid demo__grid--${demo.items.length}`}>
        {demo.items.map((d) => (
          <figure key={d.name}>
            <TemplatePoster
              template={d.template}
              text={d.text ?? demo.text}
              focus={d.focus ?? demo.focus}
              overrides={d.overrides}
              autoplay={playing}
              label={`${d.name}: “${d.focus ?? demo.focus}” held in place while the text around it cuts`}
            />
            <figcaption>
              <strong>{d.name}.</strong> {d.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Tag>
  )
}

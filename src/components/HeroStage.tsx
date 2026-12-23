'use client'

import { useEffect, useRef, useState } from 'react'
import { Renderer } from '@/engine/render'
import { getTemplate, templateSettings } from '@/engine/templates'
import type { Settings } from '@/engine/types'
import { resolveFont } from '@/lib/videoFonts'

const COPY = { text: 'Fonts change. Pages turn. Colours shift. One word holds still while everything else cuts.', focus: 'still' }
const STYLES = ['newspaper', 'cinematic', 'documentary', 'gaming', 'luxury', 'breaking-news']
/** Seconds per style. Backgrounds only change here, well under the three-flashes-a-second safety limit. */
const SLOT = 2.4
const STILL = 0.5

/** Same position, size and camera in every style, so the locked word never leaves its spot. */
const stageSettings = (id: string): Settings => ({
  ...templateSettings(id, COPY),
  aspect: '1:1',
  posX: 0.5,
  posY: 0.5,
  fontSize: 1.5,
  zoom: 0,
  cps: 5,
  duration: 15,
  transition: 'cut',
  bgCycle: false,
  endHold: false,
  credit: false,
})

/** Fetch a style's fonts before its turn, so it never appears in a fallback face. */
const warm = (id: string) => {
  const r = new Renderer(document.createElement('canvas'), resolveFont)
  r.configure(stageSettings(id), 0.05)
  return r.loadFonts()
}

/** Desktop hero demo: the real engine cutting between styles around one pinned word. Hidden (and idle) on small screens. */
export default function HeroStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const clock = useRef(STILL)
  const [visible, setVisible] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- respect OS setting on mount
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    const el = canvasRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = canvasRef.current
    if (!el || !visible) return
    const r = new Renderer(el, resolveFont)
    let live = true
    let raf = 0
    let shown = -1
    const draw = () => {
      const i = Math.floor(clock.current / SLOT) % STYLES.length
      if (i !== shown) {
        shown = i
        r.configure(stageSettings(STYLES[i]!), 0.75)
        setIndex(i)
        if (playing) void warm(STYLES[(i + 1) % STYLES.length]!)
      }
      r.frame(clock.current % SLOT)
    }
    void warm(STYLES[Math.floor(clock.current / SLOT) % STYLES.length]!).then(() => {
      if (!live) return
      draw()
      if (!playing) return
      let last = performance.now()
      const loop = (now: number) => {
        // Cap the step so a throttled tab resumes where it left off instead of skipping styles.
        clock.current = (clock.current + Math.min(0.1, Math.max(0, now - last) / 1000)) % (SLOT * STYLES.length)
        last = now
        draw()
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    })
    return () => {
      live = false
      cancelAnimationFrame(raf)
    }
  }, [visible, playing])

  return (
    <div className="hero-stage">
      <div className="hero-stage__deck">
        <canvas
          ref={canvasRef}
          className="hero-stage__canvas"
          width={810}
          height={810}
          role="img"
          aria-label="Demo: the word “still” stays in one place while the page, font and colours around it keep changing."
        />
      </div>
      <div className="hero-stage__bar">
        <span>{getTemplate(STYLES[index]!).name}</span>
        <button type="button" className="hero-stage__toggle" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause demo' : 'Play demo'}
        </button>
      </div>
    </div>
  )
}

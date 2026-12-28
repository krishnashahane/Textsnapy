'use client'

import { useEffect, useRef, useState } from 'react'
import { Renderer } from '@/engine/render'
import { templateSettings } from '@/engine/templates'
import type { Settings } from '@/engine/types'
import { resolveFont } from '@/lib/videoFonts'

interface Props {
  template: string
  text?: string
  focus?: string
  overrides?: Partial<Settings>
  /** Loop continuously while on screen instead of only on hover. */
  autoplay?: boolean
  label: string
}

/** Small live render of a template. Draws one still frame, animates on hover/focus or while visible. */
export default function TemplatePoster({ template, text, focus, overrides, autoplay = false, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Once the page has settled, draw a still for posters further down too, so none is ever an empty box.
  useEffect(() => {
    const ready = () => setIdle(true)
    let handle = 0
    const queue = () => {
      if ('requestIdleCallback' in window) handle = window.requestIdleCallback(ready, { timeout: 3000 })
      else handle = globalThis.setTimeout(ready, 600) as unknown as number
    }
    if (document.readyState === 'complete') queue()
    else window.addEventListener('load', queue, { once: true })
    return () => {
      window.removeEventListener('load', queue)
      if ('cancelIdleCallback' in window) window.cancelIdleCallback(handle)
      else globalThis.clearTimeout(handle)
    }
  }, [])

  const draw = visible || idle
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const animate = visible && (hover || autoplay) && !reduced

  useEffect(() => {
    const el = ref.current
    if (!el || !draw) return
    const base = templateSettings(template, text && focus ? { text, focus } : undefined)
    const s: Settings = { ...base, ...overrides, aspect: overrides?.aspect ?? '9:16', credit: false }
    const r = new Renderer(el, resolveFont)
    r.configure(s, 0.3)
    const still = Math.min(s.duration * 0.4, 1.2)
    r.frame(still)
    let live = true
    let raf = 0
    r.loadFonts().then(() => {
      if (!live) return
      r.frame(still)
      if (!animate) return
      const t0 = performance.now()
      const loop = (now: number) => {
        r.frame(((now - t0) / 1000) % s.duration)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    })
    return () => {
      live = false
      cancelAnimationFrame(raf)
    }
  }, [template, text, focus, overrides, draw, animate])

  return (
    <canvas
      ref={ref}
      className="poster"
      role="img"
      aria-label={label}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    />
  )
}

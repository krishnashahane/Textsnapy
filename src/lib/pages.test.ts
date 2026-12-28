import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { NextRequest } from 'next/server'
import { describe, expect, it, vi } from 'vitest'
import { DEMOS, EXTRA_DEMOS } from '@/content/demos'
import { GUIDES } from '@/content/guides'
import { TOOLS } from '@/content/tools'
import { getTemplate, templateSettings } from '@/engine/templates'
import { proxy } from '@/proxy'
import config from '../../next.config'
import { AD_PATHS, FILES, getPage, PAGES } from './pages'
import { firstSentence } from './text'

// Tool copy embeds live demos, whose web fonts only load in a real build.
vi.mock('@/components/ToolDemo', () => ({ default: () => null }))

const APP = 'src/app'
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))

/** Every route that exists on disk, with the file that renders it. */
const routes = walk(APP)
  .filter((f) => f.endsWith('page.tsx'))
  .flatMap((file) => {
    const path =
      '/' +
      file
        .slice(APP.length + 1, -'page.tsx'.length)
        .replace(/\((ads|site)\)\//, '')
        .replace(/\/$/, '')
    if (path === '/[tool]') return TOOLS.map((t) => ({ path: `/${t.slug}`, file }))
    if (path === '/guides/[slug]') return GUIDES.map((g) => ({ path: `/guides/${g.slug}`, file }))
    return [{ path, file }]
  })

describe('pages', () => {
  it('lists exactly the routes that exist', () => {
    expect(routes.map((r) => r.path).sort()).toEqual(Object.keys(PAGES).sort())
  })
  it('loads the ad script on ad pages only', () => {
    for (const { path, file } of routes) {
      const ads = getPage(path)!.ads
      expect(file.includes('(ads)'), path).toBe(ads)
      expect(readFileSync(file, 'utf8').includes('<AdSenseLoader />'), path).toBe(ads)
    }
    for (const p of ['/create', '/contact', '/privacy', '/cookies', '/terms', '/disclaimer']) expect(AD_PATHS).not.toContain(p)
  })
  it('redirects every merged page straight to a live page', async () => {
    const rules = (await config.redirects!()).filter((r) => !r.has)
    for (const p of ['/text-match-cut-generator', '/text-effect-for-shorts', '/text-animation-generator'])
      expect(rules.map((r) => r.source)).toContain(p)
    for (const r of rules) {
      expect(getPage(r.source), r.source).toBeUndefined()
      expect(getPage(r.destination), r.destination).toBeDefined()
    }
  })
  it('has real, past dates', () => {
    for (const [path, { updated }] of Object.entries(PAGES)) {
      expect(updated, path).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Date.parse(updated), path).toBeLessThanOrEqual(Date.now())
    }
    for (const g of GUIDES) expect(getPage(`/guides/${g.slug}`)!.updated >= g.published).toBe(true)
  })
  it('lists every public file, so none is answered with a 404', () => {
    for (const f of walk('public')) expect(FILES).toContain(f.slice('public'.length))
  })
})

describe('proxy', () => {
  const run = (path: string) => proxy(new NextRequest(`https://www.textsnapy.com${path}`))
  const REPORT = 'content-security-policy-report-only'
  it('gives ad pages a fresh nonce and the strict policy in report-only mode', () => {
    const [a, b] = [run('/'), run('/')].map((r) => r.headers.get(REPORT)!)
    expect(a).toMatch(/script-src 'nonce-[A-Za-z0-9+/=]{40,}'/)
    expect(a).not.toBe(b)
    // Scripts are enforced by the allowlist, not the nonce: enforcing the strict policy is a separate decision.
    expect(run('/').headers.get('content-security-policy')).toContain("frame-ancestors 'none'")
    expect(run('/').headers.get('content-security-policy')).toMatch(
      /script-src-elem 'self' 'unsafe-inline' (?!.*nonce-).*googlesyndication/,
    )
  })
  it('leaves ad-free pages and files alone', () => {
    for (const p of ['/create?s=abc', '/privacy', '/ads.txt']) {
      expect(run(p).headers.get(REPORT)).toBeNull()
      expect(run(p).headers.get('x-middleware-rewrite')).toBeNull()
    }
  })
  it('sends unknown and hostile paths to the ad-free 404', () => {
    for (const p of ['/nope', '/guides/nope', '/a/b/c', '/x.php', '/constructor', '/__proto__', '/%3Cscript%3E', '/missing']) {
      expect(run(p).headers.get('x-middleware-rewrite'), p).toBe('https://www.textsnapy.com/_missing/page')
      expect(run(p).headers.get(REPORT), p).toBeNull()
    }
  })
})

describe('content', () => {
  it('takes one sentence with one full stop', () => {
    expect(firstSentence('One. Two.')).toBe('One.')
    expect(firstSentence('Only one, with 1.5 in it.')).toBe('Only one, with 1.5 in it.')
    for (const t of TOOLS) expect(firstSentence(t.lede)).toMatch(/[^.]\.$/)
  })
  it('has no double full stops', () => {
    for (const f of [...walk('src/content'), ...walk(APP)].filter((x) => /\.tsx?$/.test(x)))
      expect(readFileSync(f, 'utf8').match(/[a-z]\.\.(?=[\s'"<`])/g), f).toBeNull()
  })
  it('has a truthful demo on every tool page', () => {
    expect(Object.keys(DEMOS).sort()).toEqual(TOOLS.map((t) => t.slug).sort())
    for (const demo of [...Object.values(DEMOS), ...Object.values(EXTRA_DEMOS)]) {
      expect(demo.text).toContain(demo.focus!)
      for (const d of demo.items) {
        expect(getTemplate(d.template).id).toBe(d.template)
        const s = { ...templateSettings(d.template), ...d.overrides }
        const cps = /(\d+) cuts per second/.exec(`${d.name} ${d.caption}`)
        if (cps) expect(s.cps, d.name).toBe(Number(cps[1]))
      }
    }
  })
})

it('security.txt has not expired', () => {
  expect(existsSync('public/.well-known/security.txt')).toBe(true)
  const expires = /^Expires: (.+)$/m.exec(readFileSync('public/.well-known/security.txt', 'utf8'))![1]!
  expect(Date.parse(expires)).toBeGreaterThan(Date.now())
})

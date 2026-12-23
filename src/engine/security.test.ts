import { describe, expect, it } from 'vitest'
import { fileName } from './export'
import { decodeShare, encodeShare, MAX_SHARE, sanitize } from './state'
import { templateSettings } from './templates'
import { MAX_FOCUS, MAX_TEXT } from './text'

const b64 = (o: unknown) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url')
const XSS = [
  '<script>alert(1)</script>',
  '"><img src=x onerror=alert(1)>',
  "javascript:alert('x')",
  '</script><svg onload=alert(1)>',
  '${alert(1)}{{constructor.constructor("alert(1)")()}}',
]
const base = templateSettings('newspaper')

describe('hostile share links', () => {
  it('keeps payloads as plain text and out of every other field', () => {
    for (const x of XSS) {
      const evil = Object.fromEntries(Object.keys(base).map((k) => [k, x]))
      const s = decodeShare(b64(evil))!
      expect(s.text).toBe(x)
      for (const k of Object.keys(base) as (keyof typeof base)[])
        if (k !== 'text' && k !== 'focus') expect(s[k], k).toEqual(base[k])
      expect(encodeShare(s)).toMatch(/^[A-Za-z0-9_-]+$/)
      expect(fileName(s, 'mp4')).toMatch(/^textsnapy-[a-z0-9-]+\.mp4$/)
    }
  })
  it('caps very long text', () => {
    const s = sanitize({
      text: 'a'.repeat(1_000_000),
      focus: 'b'.repeat(1_000_000),
    })
    expect(s.text).toHaveLength(MAX_TEXT)
    expect(s.focus).toHaveLength(MAX_FOCUS)
  })
  it('rejects oversized and malformed links without throwing', () => {
    for (const p of ['A'.repeat(MAX_SHARE + 1), '', '%%%', '<script>', b64('{"text":'), b64('\u0000\u0001')])
      expect(decodeShare(p)).toBeNull()
  })
  it('repairs wrong types and drops unknown or prototype keys', () => {
    for (const raw of [null, 1, 'x', [], [1], { text: {}, focus: [], cps: '9', duration: null, bgCycle: 'yes' }])
      expect(sanitize(raw)).toEqual(base)
    const s = decodeShare(b64('{"__proto__":{"polluted":1},"constructor":{"prototype":{"polluted":1}},"extra":1}'))!
    expect(Object.keys(s).sort()).toEqual(Object.keys(base).sort())
    expect(({} as Record<string, unknown>).polluted).toBeUndefined()
  })
  it('clamps numbers, including huge ones', () => {
    const s = decodeShare(b64('{"cps":1e308,"duration":-1e308,"fontSize":1e999,"seed":0.5}'))!
    expect([s.cps, s.duration, s.fontSize, s.seed]).toEqual([15, 2, base.fontSize, 1])
  })
})

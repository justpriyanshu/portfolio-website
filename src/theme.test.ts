import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, it, expect } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'src/theme.css'), 'utf8').replace(/\s+/g, '')

describe('theme.css', () => {
  it('defines the reference palette', () => {
    for (const t of ['--ca-ink:#191510', '--ca-blue:#2b57d6', '--ca-yellow:#f7c948', '--ca-magenta:#ff4d8d'])
      expect(css).toContain(t)
  })
  it('has the hand-drawn doodle box radius', () => {
    expect(css).toContain('border-radius:255px15px225px/15px225px15px255px')
  })
  it('ports the blink keyframes and honours reduced motion', () => {
    expect(css).toContain('@keyframesca-blink')
    expect(css).toContain('prefers-reduced-motion')
  })
})

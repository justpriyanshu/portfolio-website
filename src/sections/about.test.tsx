import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import About from './About'
import { flags, toolbox, education } from '../content'

describe('About', () => {
  it('hangs a flag for each field, with no emoji', () => {
    const { container } = render(<About />)
    for (const f of flags) expect(screen.getAllByText(f.short)[0].closest('li')).toHaveTextContent(f.long)
    expect(container.textContent).not.toMatch(/\p{Extended_Pictographic}/u)
  })

  it('groups the toolbox by area, with a logo on every tool', () => {
    render(<About />)
    for (const g of toolbox) {
      const group = screen.getByRole('heading', { name: g.title }).parentElement!
      for (const t of g.tools) {
        const item = within(group).getByText(t.name).closest('li')!
        expect(item.querySelector('img')).toHaveAttribute('src', t.logo)
      }
      for (const t of g.also) expect(within(group).getByText(t)).toBeInTheDocument()
    }
  })

  it('has three education rows with period badges', () => {
    render(<About />)
    for (const e of education) {
      expect(screen.getByText(e.title)).toBeInTheDocument()
      expect(screen.getByText(e.period)).toBeInTheDocument()
    }
  })

  it('renders both polaroids for desktop and mobile', () => {
    render(<About />)
    expect(screen.getAllByText('2026')).toHaveLength(2)
    expect(screen.getAllByText('my workspace')).toHaveLength(2)
  })
})

describe('reduced motion', () => {
  it('stops looping icons without hiding them', () => {
    const css = readFileSync('src/theme.css', 'utf8').split('prefers-reduced-motion: reduce')[1]
    const hidden = css.match(/([^{}]*)\{ display: none; \}/)![1]
    expect(hidden).toContain('.ca-splash')
    expect(hidden).not.toMatch(/ca-(wobble|spin-slow|blink|sway)/)
    expect(css).toMatch(/\.ca-sway[^}]*animation: none/)
  })
})

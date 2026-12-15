import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import About from './About'
import { focus, toolbox, education } from '../content'

describe('About', () => {
  it('names each focus area in plain text, with no emoji', () => {
    const { container } = render(<About />)
    for (const f of focus) expect(screen.getByText(f.area)).toBeInTheDocument()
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

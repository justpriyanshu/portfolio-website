import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import About from './About'
import { skills, stack, education } from '../content'

describe('About', () => {
  it('shows every skill chip', () => {
    render(<About />)
    for (const s of skills) expect(screen.getByText(s.label)).toBeInTheDocument()
  })

  it('lists the full tech stack', () => {
    render(<About />)
    for (const t of stack) expect(screen.getByText(t)).toBeInTheDocument()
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

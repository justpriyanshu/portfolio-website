import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Work, { tabOffset, cardTheme } from './Work'
import { projects } from '../content'

describe('tabOffset', () => {
  it('starts flush and spreads six tabs evenly so the last one still fits', () => {
    expect(tabOffset(0, 6)).toBe('0')
    expect(tabOffset(1, 6)).toBe('min(calc(21% - 72px), calc((100% - 250px) * 0.2))')
    expect(tabOffset(5, 6)).toBe('min(calc(105% - 72px), calc((100% - 250px) * 1))')
  })
})

describe('cardTheme', () => {
  it('uses white text on blue and ink cards only', () => {
    expect(cardTheme('blue').dark).toBe(true)
    expect(cardTheme('ink').dark).toBe(true)
    expect(cardTheme('yellow').dark).toBe(false)
    expect(cardTheme('magenta').dark).toBe(false)
  })
})

describe('Work', () => {
  it('renders six numbered project cards linking to their repos', () => {
    render(<Work />)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(6)
    cards.forEach((card, i) => {
      expect(within(card).getByText(`Project 0${i + 1}`)).toBeInTheDocument()
      expect(within(card).getByRole('link', { name: /view project/i })).toHaveAttribute('href', projects[i].repo)
    })
  })

  it('adds live demo links where a project has one', () => {
    render(<Work />)
    const live = screen.getAllByRole('link', { name: /live demo/i }).map((a) => a.getAttribute('href'))
    expect(live).toEqual(['https://reposcout-1.onrender.com/', 'https://amazon-hackon.vercel.app/'])
  })
})

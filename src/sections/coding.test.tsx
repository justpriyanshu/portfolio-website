import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import Coding from './Coding'
import { coding } from '../content'

describe('Coding', () => {
  it('links every platform card to the live profile', () => {
    render(<Coding />)
    for (const p of coding.platforms)
      expect(screen.getByRole('link', { name: `${p.name} profile` })).toHaveAttribute('href', p.url)
  })

  it('shows current and peak rating for rated platforms', () => {
    render(<Coding />)
    for (const p of coding.platforms.filter((p) => p.rating)) {
      const card = screen.getByRole('article', { name: p.name })
      expect(within(card).getByText(String(p.rating))).toBeInTheDocument()
      expect(within(card).getByText(`peak ${p.max}`)).toBeInTheDocument()
    }
  })

  it('steps through contests from the keyboard', () => {
    render(<Coding />)
    const chart = screen.getByRole('slider', { name: 'Codeforces rating history' })
    const h = coding.platforms[0].history
    fireEvent.focus(chart)
    expect(screen.getByText(h.at(-1)!.name)).toBeInTheDocument()
    fireEvent.keyDown(chart, { key: 'ArrowLeft' })
    expect(screen.getByText(h.at(-2)!.name)).toBeInTheDocument()
  })

  it('says when the numbers were taken', () => {
    render(<Coding />)
    expect(screen.getByText(`Numbers as of ${coding.asOf}`)).toBeInTheDocument()
  })
})

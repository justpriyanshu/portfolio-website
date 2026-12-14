import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'

const reduced = vi.hoisted(() => ({ value: false }))
vi.mock('motion/react', async (orig) => {
  const mod = await orig<typeof import('motion/react')>()
  return { ...mod, useReducedMotion: () => reduced.value }
})

import { dropInInitial, LetterReveal, FadeUp, EASE } from './index'

afterEach(() => { reduced.value = false })

describe('dropInInitial', () => {
  it('overshoots the resting tilt by 1.8x like the reference', () => {
    expect(dropInInitial(-4, -28)).toEqual({ opacity: 0, y: -28, rotate: -7.2 })
  })
})

describe('EASE', () => {
  it('is the reference cubic-bezier', () => {
    expect(EASE).toEqual([0.22, 1, 0.36, 1])
  })
})

describe('LetterReveal', () => {
  it('splits into hidden per-letter spans with an sr-only copy', () => {
    const { container } = render(<LetterReveal text="HI YO" />)
    expect(container.querySelector('.sr-only')?.textContent).toBe('HI YO')
    expect(container.querySelectorAll('[aria-hidden="true"] > span')).toHaveLength(4)
  })

  it('renders plain text when reduced motion is on', () => {
    reduced.value = true
    const { container } = render(<LetterReveal text="HI" />)
    expect(container.textContent).toBe('HI')
    expect(container.querySelector('.sr-only')).toBeNull()
  })
})

describe('FadeUp', () => {
  it('renders children without a hidden inline style under reduced motion', () => {
    reduced.value = true
    render(<FadeUp><p>hello</p></FadeUp>)
    const p = screen.getByText('hello')
    expect(p.parentElement?.getAttribute('style') ?? '').not.toContain('opacity')
  })
})

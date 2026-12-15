import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'
import Hero from './Hero'
import { site } from '../content'

describe('Header', () => {
  it('links to every section anchor', () => {
    render(<Header />)
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const hrefs = within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(['#home', '#about', '#work', '#opensource', '#coding'])
    expect(screen.getAllByRole('link', { name: /contact/i })[0]).toHaveAttribute('href', '#contact')
  })

  it('toggles the mobile menu', async () => {
    render(<Header />)
    const btn = screen.getByRole('button', { name: 'Toggle menu' })
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(btn)
    expect(btn).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('Hero', () => {
  it('has the headline and the big name', () => {
    const { container } = render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I build software and models that hold up to scrutiny.')
    expect([...container.querySelectorAll('.sr-only')].some((n) => n.textContent === 'PRIYANSHU')).toBe(true)
  })

  it('has four photo spots for cats and me', () => {
    render(<Hero />)
    for (const p of site.heroPhotos) expect(screen.getByAltText(p.caption)).toHaveAttribute('src', p.src)
    expect(site.heroPhotos).toHaveLength(4)
  })
})

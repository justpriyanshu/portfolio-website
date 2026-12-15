import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import OpenSource from './OpenSource'
import { orgs, prs } from '../content'

describe('OpenSource', () => {
  it('gives each project a folder card holding its own PRs', () => {
    render(<OpenSource />)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(4)
    cards.forEach((card, i) => {
      expect(within(card).getByRole('heading', { name: orgs[i].name })).toBeInTheDocument()
      const own = prs.filter((p) => p.repo === orgs[i].repo)
      expect(own.length).toBeGreaterThan(0)
      for (const p of own)
        expect(within(card).getByRole('link', { name: new RegExp(`#${p.number}`) })).toHaveAttribute('href', p.url)
    })
  })

  it('links to the repo and to all of my PRs there', () => {
    render(<OpenSource />)
    const card = screen.getAllByRole('article')[0]
    expect(within(card).getByRole('link', { name: /view my prs/i })).toHaveAttribute('href', 'https://github.com/osm-search/Nominatim/pulls?q=author%3Ajustpriyanshu')
    expect(within(card).getByRole('link', { name: /repository/i })).toHaveAttribute('href', 'https://github.com/osm-search/Nominatim')
  })

  it('badges 9 merged and 1 in review', () => {
    render(<OpenSource />)
    expect(screen.getAllByText('merged')).toHaveLength(9)
    expect(screen.getAllByText('in review')).toHaveLength(1)
  })

  it('shows no pull request counts', () => {
    const { container } = render(<OpenSource />)
    expect(container.textContent).not.toMatch(/\d+ (pull requests?|projects)/i)
  })
})

import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import OpenSource from './OpenSource'
import { orgs } from '../content'

describe('OpenSource', () => {
  it('gives each project a folder card with a screenshot linking to its site', () => {
    render(<OpenSource />)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(4)
    cards.forEach((card, i) => {
      expect(within(card).getByRole('heading', { name: orgs[i].name })).toBeInTheDocument()
      const shot = within(card).getByAltText(orgs[i].shot.alt)
      expect(shot).toHaveAttribute('src', orgs[i].shot.src)
      expect(shot.closest('a')).toHaveAttribute('href', orgs[i].site)
    })
  })

  it('links to the repo and to all of my PRs there', () => {
    render(<OpenSource />)
    const card = screen.getAllByRole('article')[0]
    expect(within(card).getByRole('link', { name: /view my prs/i })).toHaveAttribute('href', 'https://github.com/osm-search/Nominatim/pulls?q=author%3Ajustpriyanshu')
    expect(within(card).getByRole('link', { name: /repository/i })).toHaveAttribute('href', 'https://github.com/osm-search/Nominatim')
  })

  it('shows no PR list, merge badges or counts', () => {
    const { container } = render(<OpenSource />)
    expect(container.textContent).not.toMatch(/merged|in review|#\d+|\d+ pull requests?/i)
  })
})

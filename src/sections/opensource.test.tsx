import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import OpenSource from './OpenSource'
import { orgs, prs } from '../content'

describe('OpenSource', () => {
  it('shows a tile for every project contributed to', () => {
    render(<OpenSource />)
    for (const o of orgs) expect(screen.getByRole('link', { name: o.name })).toHaveAttribute('href', o.url)
  })

  it('lists every PR as a link to the pull request', () => {
    render(<OpenSource />)
    for (const p of prs) {
      expect(screen.getByRole('link', { name: new RegExp(`#${p.number}`) })).toHaveAttribute('href', p.url)
    }
  })

  it('badges 11 merged and 1 in review', () => {
    render(<OpenSource />)
    expect(screen.getAllByText('merged')).toHaveLength(11)
    expect(screen.getAllByText('in review')).toHaveLength(1)
  })
})

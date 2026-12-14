import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Contact from './Contact'
import Footer from './Footer'

describe('Contact', () => {
  it('the big CONTACT card opens an email', () => {
    render(<Contact />)
    expect(screen.getByRole('link', { name: /email priyanshu/i })).toHaveAttribute('href', 'mailto:priyanshuranjan055@gmail.com')
  })
})

describe('Footer', () => {
  it('has the copyright line and all four socials', () => {
    const { container } = render(<Footer />)
    expect(screen.getByText('© 2026 Priyanshu Ranjan')).toBeInTheDocument()
    for (const label of ['GitHub', 'LinkedIn', 'Codeforces', 'Codolio'])
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/portfoliofy/i)
  })
})

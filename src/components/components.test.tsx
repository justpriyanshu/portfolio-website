import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ExtLink, Polaroid, SocialButton } from './atoms'

describe('ExtLink', () => {
  it('opens in a new tab safely', () => {
    render(<ExtLink href="https://example.com">x</ExtLink>)
    const a = screen.getByRole('link', { name: 'x' })
    expect(a).toHaveAttribute('target', '_blank')
    expect(a).toHaveAttribute('rel', 'noopener noreferrer')
    expect(a).toHaveAttribute('href', 'https://example.com')
  })
})

describe('Polaroid', () => {
  it('shows a lazy image captioned with its caption', () => {
    render(<Polaroid src="/a.jpg" caption="my workspace" />)
    expect(screen.getByText('my workspace')).toBeInTheDocument()
    const img = screen.getByRole('img', { name: 'my workspace' })
    expect(img).toHaveAttribute('src', '/a.jpg')
    expect(img).toHaveAttribute('loading', 'lazy')
  })
})

describe('SocialButton', () => {
  it('is labelled with the network name', () => {
    render(<SocialButton social={{ label: 'GitHub', url: 'https://github.com/x', color: 'red' }} />)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/x')
  })
})

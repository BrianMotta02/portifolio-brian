import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('mostra o selo da marca', () => {
    render(<Hero />)
    expect(screen.getByText('Motta Systems')).toBeInTheDocument()
  })

  it('mostra o título principal', () => {
    render(<Hero />)
    expect(
      screen.getByRole('heading', { name: /seus sistemas não conversam entre si/i })
    ).toBeInTheDocument()
  })

  it('tem um link pro WhatsApp que abre em nova aba', () => {
    render(<Hero />)
    const link = screen.getByRole('link', { name: /falar no whatsapp/i })
    expect(link).toHaveAttribute('href', expect.stringContaining('wa.me/5551998160686'))
    expect(link).toHaveAttribute('target', '_blank')
  })
})

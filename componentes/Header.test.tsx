import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('mostra o selo da marca', () => {
    render(<Header />)
    expect(screen.getByText('Motta Systems')).toBeInTheDocument()
  })

  it('tem links de navegação pras seções principais', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: 'Serviços' })).toHaveAttribute('href', '#servicos')
    expect(screen.getByRole('link', { name: 'Cases' })).toHaveAttribute('href', '#cases')
  })

  it('tem um link pro WhatsApp que abre em nova aba', () => {
    render(<Header />)
    const link = screen.getByRole('link', { name: /falar no whatsapp/i })
    expect(link).toHaveAttribute('href', expect.stringContaining('wa.me/5551998160686'))
    expect(link).toHaveAttribute('target', '_blank')
  })
})

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Contato } from './Contato'

describe('Contato', () => {
  it('tem um link pro WhatsApp com a mensagem esperada', () => {
    render(<Contato />)
    const link = screen.getByRole('link', { name: /falar no whatsapp/i })
    expect(link).toHaveAttribute('href', expect.stringContaining('wa.me/5551998160686'))
    expect(link).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('processo/ideia'))
    )
  })
})

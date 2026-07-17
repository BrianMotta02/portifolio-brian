import { describe, expect, it } from 'vitest'
import { montarLinkWhatsapp, numeroWhatsapp } from './contato'

describe('montarLinkWhatsapp', () => {
  it('usa o número de WhatsApp correto', () => {
    expect(numeroWhatsapp).toBe('5551998160686')
  })

  it('monta a URL com a mensagem codificada', () => {
    const link = montarLinkWhatsapp('Olá, tudo bem?')
    expect(link).toBe('https://wa.me/5551998160686?text=Ol%C3%A1%2C%20tudo%20bem%3F')
  })
})

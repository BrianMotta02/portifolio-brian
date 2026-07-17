import { describe, expect, it } from 'vitest'
import { servicos } from './servicos'

describe('servicos', () => {
  it('tem exatamente 4 serviços', () => {
    expect(servicos).toHaveLength(4)
  })

  it('cada serviço tem id único, título, descrição e preço não vazios', () => {
    const idsUnicos = new Set(servicos.map((s) => s.id))
    expect(idsUnicos.size).toBe(servicos.length)

    servicos.forEach((servico) => {
      expect(servico.titulo.trim().length).toBeGreaterThan(0)
      expect(servico.descricao.trim().length).toBeGreaterThan(0)
      expect(servico.precoApartirDe).toMatch(/^A partir de R\$/)
    })
  })
})

import { describe, expect, it } from 'vitest'
import { etapasComoFunciona } from './comoFunciona'

describe('etapasComoFunciona', () => {
  it('tem exatamente 4 etapas numeradas de 1 a 4, em ordem', () => {
    expect(etapasComoFunciona).toHaveLength(4)
    etapasComoFunciona.forEach((etapa, indice) => {
      expect(etapa.numero).toBe(indice + 1)
      expect(etapa.titulo.trim().length).toBeGreaterThan(0)
      expect(etapa.descricao.trim().length).toBeGreaterThan(0)
    })
  })
})

import { describe, expect, it } from 'vitest'
import { servicos } from './servicos'
import { casos } from './casos'

describe('casos', () => {
  it('tem 4 cases, um por categoria de serviço', () => {
    expect(casos).toHaveLength(4)
  })

  it('cada case tem categoria correspondente a um serviço existente', () => {
    const titulosDeServicos = servicos.map((s) => s.titulo)
    casos.forEach((caso) => {
      expect(titulosDeServicos).toContain(caso.categoria)
    })
  })

  it('nenhum case cita nome de empresa (Unimed ou Grupo Koch)', () => {
    const textoCompleto = casos
      .map((c) => `${c.titulo} ${c.descricao} ${c.resultado}`)
      .join(' ')
      .toLowerCase()
    expect(textoCompleto).not.toMatch(/unimed|koch/)
  })

  it('o case de automação tem a métrica numérica real (3h para 2h)', () => {
    const casoDeAutomacao = casos.find((c) => c.id === 'reducao-tarefa-manual')
    expect(casoDeAutomacao?.metrica).toEqual({
      de: 3,
      para: 2,
      sufixo: 'h/dia',
      rotulo: 'tempo do processo',
    })
  })

  it('o case de nota fiscal tem a métrica numérica real (240min para 10min)', () => {
    const casoDeNotaFiscal = casos.find((c) => c.id === 'extracao-nota-fiscal')
    expect(casoDeNotaFiscal?.metrica).toEqual({
      de: 240,
      para: 10,
      sufixo: 'min/nota',
      rotulo: 'tempo de lançamento manual',
    })
  })

  it('os outros 2 cases não têm métrica numérica (sem número inventado)', () => {
    const semMetrica = casos.filter(
      (c) => c.id !== 'reducao-tarefa-manual' && c.id !== 'extracao-nota-fiscal'
    )
    expect(semMetrica).toHaveLength(2)
    semMetrica.forEach((caso) => expect(caso.metrica).toBeUndefined())
  })
})

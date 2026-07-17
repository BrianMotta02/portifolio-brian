import { describe, expect, it } from 'vitest'
import { naoEParaQuemE, paraQuemE } from './publicoAlvo'

describe('publicoAlvo', () => {
  it('tem pelo menos 3 itens em paraQuemE, todos não vazios', () => {
    expect(paraQuemE.length).toBeGreaterThanOrEqual(3)
    paraQuemE.forEach((item) => expect(item.trim().length).toBeGreaterThan(0))
  })

  it('tem pelo menos 2 itens em naoEParaQuemE, todos não vazios', () => {
    expect(naoEParaQuemE.length).toBeGreaterThanOrEqual(2)
    naoEParaQuemE.forEach((item) => expect(item.trim().length).toBeGreaterThan(0))
  })
})

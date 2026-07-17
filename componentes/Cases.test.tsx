import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { casos } from '@/dados/casos'
import { Cases } from './Cases'

describe('Cases', () => {
  it('renderiza título de cada case', () => {
    render(<Cases />)
    casos.forEach((caso) => {
      expect(screen.getByText(caso.titulo)).toBeInTheDocument()
    })
  })

  it('renderiza o resultado em texto pros cases sem métrica numérica', () => {
    render(<Cases />)
    casos
      .filter((caso) => !caso.metrica)
      .forEach((caso) => {
        expect(screen.getByText(caso.resultado)).toBeInTheDocument()
      })
  })

  it('renderiza o rótulo da métrica pro case com métrica numérica', () => {
    render(<Cases />)
    const casoComMetrica = casos.find((caso) => caso.metrica)
    expect(casoComMetrica).toBeDefined()
    expect(screen.getByText(casoComMetrica!.metrica!.rotulo)).toBeInTheDocument()
  })
})

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { casos } from '@/dados/casos'
import { Cases } from './Cases'

describe('Cases', () => {
  it('renderiza título e resultado de cada case', () => {
    render(<Cases />)
    casos.forEach((caso) => {
      expect(screen.getByText(caso.titulo)).toBeInTheDocument()
      expect(screen.getByText(caso.resultado)).toBeInTheDocument()
    })
  })
})

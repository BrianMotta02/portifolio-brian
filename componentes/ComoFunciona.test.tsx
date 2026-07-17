import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { etapasComoFunciona } from '@/dados/comoFunciona'
import { ComoFunciona } from './ComoFunciona'

describe('ComoFunciona', () => {
  it('renderiza título de cada etapa', () => {
    render(<ComoFunciona />)
    etapasComoFunciona.forEach((etapa) => {
      expect(screen.getByText(etapa.titulo)).toBeInTheDocument()
    })
  })
})

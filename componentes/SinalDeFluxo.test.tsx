import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SinalDeFluxo } from './SinalDeFluxo'

describe('SinalDeFluxo', () => {
  it('tem um link pra cada seção do site', () => {
    render(<SinalDeFluxo />)
    expect(screen.getByRole('link', { name: 'Serviços' })).toHaveAttribute('href', '#servicos')
    expect(screen.getByRole('link', { name: 'Contato' })).toHaveAttribute('href', '#contato')
  })

  it('mostra o nó luminoso que acompanha o scroll', () => {
    render(<SinalDeFluxo />)
    expect(screen.getByTestId('sinal-de-fluxo-no')).toBeInTheDocument()
  })
})

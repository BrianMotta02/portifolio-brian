import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { servicos } from '@/dados/servicos'
import { Servicos } from './Servicos'

describe('Servicos', () => {
  it('renderiza título e preço de cada serviço', () => {
    render(<Servicos />)
    servicos.forEach((servico) => {
      expect(screen.getByText(servico.titulo)).toBeInTheDocument()
      expect(screen.getByText(servico.precoApartirDe)).toBeInTheDocument()
    })
  })

  it('clicar num serviço mostra a tela dele no notebook', async () => {
    render(<Servicos />)
    fireEvent.click(screen.getByText('Integração de Sistemas'))
    await waitFor(() => {
      expect(screen.getAllByText('ERP').length).toBeGreaterThan(0)
    })
  })
})

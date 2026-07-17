import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RedeDeNos } from './RedeDeNos'

describe('RedeDeNos', () => {
  it('renderiza o svg de fundo decorativo', () => {
    render(<RedeDeNos />)
    const svg = screen.getByTestId('rede-de-nos')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('não quebra ao mover o mouse sobre o svg', () => {
    render(<RedeDeNos />)
    const svg = screen.getByTestId('rede-de-nos')
    fireEvent.mouseMove(svg, { clientX: 120, clientY: 60 })
    expect(svg).toBeInTheDocument()
  })
})

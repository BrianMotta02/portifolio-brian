import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Home from './page'

describe('Home', () => {
  it('renderiza todas as seções na página', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { name: /seus sistemas não conversam entre si/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /pra quem é/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /serviços/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /como funciona/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /cases/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /sobre mim/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /processo manual ou ideia de sistema/i })).toBeInTheDocument()
  })
})

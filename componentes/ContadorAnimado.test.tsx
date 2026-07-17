import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContadorAnimado } from './ContadorAnimado'

describe('ContadorAnimado', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('mostra o valor final imediatamente quando o usuário prefere menos movimento', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }))

    render(<ContadorAnimado de={3} para={2} sufixo="h" />)

    expect(screen.getByText('2h')).toBeInTheDocument()
  })
})

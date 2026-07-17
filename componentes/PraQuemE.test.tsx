import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { naoEParaQuemE, paraQuemE } from '@/dados/publicoAlvo'
import { PraQuemE } from './PraQuemE'

describe('PraQuemE', () => {
  it('renderiza todos os itens de paraQuemE e naoEParaQuemE', () => {
    render(<PraQuemE />)
    ;[...paraQuemE, ...naoEParaQuemE].forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument()
    })
  })
})

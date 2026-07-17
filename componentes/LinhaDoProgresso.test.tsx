import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LinhaDoProgresso } from './LinhaDoProgresso'

describe('LinhaDoProgresso', () => {
  it('renderiza o conteúdo filho independente do progresso de rolagem', () => {
    render(
      <LinhaDoProgresso>
        <p>conteúdo das etapas</p>
      </LinhaDoProgresso>
    )
    expect(screen.getByText('conteúdo das etapas')).toBeInTheDocument()
  })
})

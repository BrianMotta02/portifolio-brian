import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

describe('AnimacaoAoRolar', () => {
  it('renderiza o conteúdo filho', () => {
    render(
      <AnimacaoAoRolar>
        <p>conteúdo da seção</p>
      </AnimacaoAoRolar>
    )
    expect(screen.getByText('conteúdo da seção')).toBeInTheDocument()
  })
})

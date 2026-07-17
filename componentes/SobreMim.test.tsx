import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SobreMim } from './SobreMim'

describe('SobreMim', () => {
  it('mostra o título da seção e a stack técnica', () => {
    render(<SobreMim />)
    expect(screen.getByRole('heading', { name: /sobre mim/i })).toBeInTheDocument()
    expect(screen.getByText(/node\.js, python, oracle\/sql/i)).toBeInTheDocument()
  })
})

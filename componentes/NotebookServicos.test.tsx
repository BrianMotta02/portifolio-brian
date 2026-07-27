import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NotebookServicos } from './NotebookServicos'

describe('NotebookServicos', () => {
  it('renderiza a moldura do notebook', () => {
    render(<NotebookServicos servicoAtivoId="automacao" />)
    expect(screen.getByTestId('notebook-servicos')).toBeInTheDocument()
  })

  it('mostra a tela correspondente ao serviço ativo', () => {
    render(<NotebookServicos servicoAtivoId="integracao" />)
    expect(screen.getByText('ERP')).toBeInTheDocument()
    expect(screen.getByText('CRM')).toBeInTheDocument()
  })

  it('cai pra tela padrão se o id do serviço não for reconhecido', () => {
    render(<NotebookServicos servicoAtivoId="inexistente" />)
    expect(screen.getByText('Robô')).toBeInTheDocument()
  })

  it('modo compacto renderiza a mesma tela sem a moldura de notebook', () => {
    render(<NotebookServicos servicoAtivoId="crm-erp" compacto />)
    expect(screen.getByTestId('notebook-servicos-compacto')).toBeInTheDocument()
    expect(screen.queryByTestId('notebook-servicos')).not.toBeInTheDocument()
  })
})

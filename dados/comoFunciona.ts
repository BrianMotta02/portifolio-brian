export interface EtapaComoFunciona {
  numero: number
  titulo: string
  descricao: string
}

export const etapasComoFunciona: EtapaComoFunciona[] = [
  {
    numero: 1,
    titulo: 'Você me chama no WhatsApp',
    descricao: 'Conta o processo manual ou a ideia de sistema que precisa sair do papel.',
  },
  {
    numero: 2,
    titulo: 'Alinhamos o escopo',
    descricao: 'Definimos juntos o que será entregue, prazo estimado e valor do projeto.',
  },
  {
    numero: 3,
    titulo: 'Desenvolvo a solução',
    descricao: 'Você acompanha o progresso e tira dúvidas direto comigo, sem intermediários.',
  },
  {
    numero: 4,
    titulo: 'Entrego funcionando',
    descricao: 'Sistema ou automação no ar, com o suporte necessário pra ajustes iniciais.',
  },
]

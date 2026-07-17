export interface Caso {
  id: string
  categoria: string
  titulo: string
  descricao: string
  resultado: string
  metrica?: {
    de: number
    para: number
    sufixo: string
    rotulo: string
  }
}

export const casos: Caso[] = [
  {
    id: 'reducao-tarefa-manual',
    categoria: 'Automação/RPA',
    titulo: 'Automação de processo manual recorrente',
    descricao:
      'Uma tarefa que uma pessoa da equipe realizava manualmente todos os dias foi transformada em uma automação executada pelo sistema.',
    resultado:
      'De ~3h de trabalho manual por dia para uma automação que roda sozinha em cerca de 2h — a pessoa responsável ficou livre pra atuar em outras atividades.',
    metrica: { de: 3, para: 2, sufixo: 'h/dia', rotulo: 'tempo do processo' },
  },
  {
    id: 'extracao-nota-fiscal',
    categoria: 'Agentes de IA',
    titulo: 'Leitura automática de nota fiscal recebida por e-mail',
    descricao:
      'Notas fiscais chegavam por e-mail e eram lançadas manualmente no sistema. Uma automação com IA passou a ler o PDF, extrair os dados e integrar direto ao ERP.',
    resultado: 'Eliminação da digitação manual de notas fiscais recebidas por e-mail.',
  },
  {
    id: 'integracao-pedidos-erp',
    categoria: 'Integração de Sistemas',
    titulo: 'Integração entre sistema de pedidos e ERP',
    descricao:
      'Pedidos pendentes exigiam tratamento manual diário pela equipe operacional. Uma integração direta entre os sistemas passou a identificar e tratar esses casos automaticamente.',
    resultado: 'Eliminação da intervenção manual diária da equipe operacional nesse processo.',
  },
  {
    id: 'portal-automacoes',
    categoria: 'CRM/ERP sob Medida',
    titulo: 'Portal interno para centralizar automações',
    descricao:
      'A empresa tinha vários robôs e automações rodando sem um lugar central pra acompanhar status e execução. Foi construído um portal web interno com painel de controle desses processos.',
    resultado: 'Visibilidade centralizada de todas as automações e robôs em um único painel.',
  },
]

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
      'De ~3h de trabalho manual por dia para uma automação que roda sozinha em cerca de 2h, deixando a pessoa responsável livre pra atuar em outras atividades.',
    metrica: { de: 3, para: 2, sufixo: 'h/dia', rotulo: 'tempo do processo' },
  },
  {
    id: 'extracao-nota-fiscal',
    categoria: 'Agentes de IA',
    titulo: 'Leitura automática de nota fiscal recebida por e-mail',
    descricao:
      'Notas fiscais chegavam por e-mail e eram lançadas manualmente no sistema. Uma automação com IA passou a ler o PDF, extrair os dados e integrar direto ao ERP.',
    resultado:
      'De 10min de trabalho manual por nota para 0, o processo roda sozinho e o colaborador foca em outra atividade.',
    metrica: { de: 10, para: 0, sufixo: 'min/nota', rotulo: 'tempo de lançamento manual' },
  },
  {
    id: 'integracao-pedidos-erp',
    categoria: 'Integração de Sistemas',
    titulo: 'Integração entre sistema de pedidos e ERP',
    descricao:
      'Pedidos pendentes exigiam tratamento manual diário pela equipe operacional. Uma integração direta entre os sistemas passou a identificar e tratar esses casos automaticamente.',
    resultado:
      'Eliminação completa da intervenção manual diária da equipe operacional nesse processo, que hoje roda sozinho.',
  },
  {
    id: 'portal-automacoes',
    categoria: 'CRM/ERP sob Medida',
    titulo: 'Portal interno para centralizar automações',
    descricao:
      'A empresa tinha vários robôs e automações rodando sem um lugar central pra acompanhar status e execução. Foi construído um portal web interno com painel de controle desses processos.',
    resultado:
      'Visibilidade completa e centralizada de todas as automações e robôs da empresa em um único painel, sem precisar caçar informação espalhada.',
  },
]

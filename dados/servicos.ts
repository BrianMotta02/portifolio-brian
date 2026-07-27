export interface Servico {
  id: string
  titulo: string
  descricao: string
  precoApartirDe: string
}

export const servicos: Servico[] = [
  {
    id: 'automacao',
    titulo: 'Automação/RPA',
    descricao:
      'Substituímos tarefas manuais e repetitivas, como leitura de arquivos, digitação e conferência, por robôs que rodam sozinhos, liberando sua equipe pra outras atividades.',
    precoApartirDe: 'A partir de R$ 1.199',
  },
  {
    id: 'integracao',
    titulo: 'Integração de Sistemas',
    descricao:
      'Conectamos ERP, CRM e sistemas internos que não conversam entre si, eliminando planilhas intermediárias e digitação duplicada.',
    precoApartirDe: 'A partir de R$ 3.500',
  },
  {
    id: 'agentes-ia',
    titulo: 'Agentes de IA',
    descricao:
      'Assistentes que leem documentos, extraem dados e tomam decisões simples usando IA aplicada diretamente ao seu processo de negócio.',
    precoApartirDe: 'A partir de R$ 4.500',
  },
  {
    id: 'crm-erp',
    titulo: 'CRM/ERP sob Medida',
    descricao:
      'Construímos sistemas internos, como CRM, ERP e dashboards de gestão, sob medida quando a ferramenta pronta não serve pro seu processo.',
    precoApartirDe: 'A partir de R$ 8.000',
  },
]

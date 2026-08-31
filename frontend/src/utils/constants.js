// Constantes do dominio, alinhadas ao backend (models e regras de negocio)

export const STATUS_AGENDAMENTO = [
  'Pronto',
  'Contato',
  'Negociação',
  'Ganho',
  'Perdido',
  'Reagendado'
];

export const STATUS_PROSPECCAO = [
  'Pronto',
  'Contato',
  'Negociação',
  'Ganho',
  'Perdido'
];

export const SUB_ETAPAS = ['Contato', 'Necessidade', 'Orçamento'];

export const ORIGENS = [
  'Placas',
  'Renovação Perdida',
  'Seguro Novo Perdido',
  'Oportunidade'
];

export const PRODUTOS = [
  'Automóvel',
  'Vida',
  'Vida em Grupo',
  'Residencial',
  'Empresarial',
  'Responsabilidade Civil',
  'Frota',
  'Energia Solar',
  'Equipamentos Agrícolas',
  'Consórcio',
  'Equipamentos em Geral'
];

// Cor por status para os badges do funil
export const COR_STATUS = {
  Pronto: '#6c93f0',
  Contato: '#e8a33d',
  Negociação: '#a06cf0',
  Ganho: '#45c9b3',
  Perdido: '#e5626b',
  Reagendado: '#8a94a6'
};

export function formatarData(valor) {
  if (!valor) return '—';
  const d = new Date(valor);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('pt-BR');
}

export function formatarDataHora(valor) {
  if (!valor) return '—';
  const d = new Date(valor);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR');
}

// Extrai a mensagem de erro padronizada da API
export function mensagemErro(err, fallback = 'Ocorreu um erro. Tente novamente.') {
  return (
    err?.response?.data?.erro ||
    err?.response?.data?.campos?.[0]?.msg ||
    err?.message ||
    fallback
  );
}

export const PAGE_LABELS = {
  inicio: 'Página inicial', equipamentos: 'Equipamentos', linha: 'Páginas das linhas de locação',
  armazem: 'Armazém', orcamento: 'Orçamento', empresa: 'Empresa', contato: 'Contato',
} as const;

export const ZONE_LABELS = {
  cabecalho: 'Cabeçalho e navegação', menu: 'Menu de navegação', abertura: 'Abertura da página', simulador: 'Simulador de obra',
  busca: 'Busca e filtros', fichas: 'Fichas de produtos', cobertura: 'Cobertura de entregas',
  armazem: 'Destaques do armazém', conteudo: 'Área de conteúdo', romaneio: 'Romaneio', rodape: 'Rodapé',
} as const;

export const DEVICE_LABELS = { estreita: 'Tela estreita', larga: 'Tela larga' } as const;
export const HEAT_COLUMNS = 8;
export const HEAT_ROWS = 5;
export const MAX_ANALYTICS_BATCH = 32;

export type AnalyticsPage = keyof typeof PAGE_LABELS;
export type AnalyticsDevice = keyof typeof DEVICE_LABELS;
export type AnalyticsZone = keyof typeof ZONE_LABELS;
export type AnalyticsEvent = { kind: 'page' } | { kind: 'view' | 'click'; product: string }
  | { kind: 'heat'; zone: AnalyticsZone; cell: number };

export function analyticsPage(path: string): AnalyticsPage | undefined {
  const route = path.replace(/\/$/, '');
  if (!route) return 'inicio';
  if (/^\/equipamentos\/[a-z0-9-]+$/.test(route)) return 'linha';
  const key = route.slice(1);
  return key !== 'inicio' && key !== 'linha' && Object.hasOwn(PAGE_LABELS, key) ? key as AnalyticsPage : undefined;
}

import type { WorkStage } from '@/lib/types/catalog';

export const WORK_STAGES: WorkStage[] = [
  {
    id: 'stage-fundacao',
    slug: 'fundacao-e-solo',
    label: 'Fundação e Solo',
    phaseTitle: 'Escavação, drenagem e compactação inicial',
    objective:
      'Prepare valas, sapatas e aterros sem atraso por água acumulada ou solo mal adensado.',
    equipmentIds: ['eq-compactador-sapo', 'eq-motobomba-3pol', 'eq-martelete-30kg'],
    warehouseIds: ['wh-pa-bico', 'wh-bota-composite', 'wh-mangueira-descarga'],
  },
  {
    id: 'stage-estrutura',
    slug: 'estrutura-e-concretagem',
    label: 'Estrutura e Laje',
    phaseTitle: 'Escoramento metálico, traço de concreto e vibração',
    objective:
      'Garanta volume constante de concreto bem vibrado e lajes niveladas com segurança estrutural.',
    equipmentIds: ['eq-betoneira-400l', 'eq-vibrador-concreto', 'eq-escora-360'],
    warehouseIds: ['wh-carrinho-mao', 'wh-luva-nitrilica', 'wh-extensao-25m'],
  },
  {
    id: 'stage-alvenaria',
    slug: 'alvenaria-e-instalacoes',
    label: 'Alvenaria e Instalações',
    phaseTitle: 'Elevação de insumos, corte de blocos e rasgos',
    objective:
      'Abasteça os pavimentos rápido com guincho de coluna e abra passagens elétricas e hidráulicas limpas.',
    equipmentIds: ['eq-guincho-coluna', 'eq-martelete-perfurador', 'eq-serra-marmore'],
    warehouseIds: ['wh-disco-diamantado', 'wh-linha-pedreiro', 'wh-capacete-classe-b'],
  },
  {
    id: 'stage-fachada',
    slug: 'fachada-e-reforma',
    label: 'Fachada e Acabamento',
    phaseTitle: 'Acesso em altura, corte de aço, porcelanato e lavagem',
    objective:
      'Conclua reboco externo, serralheria, assentamento e entrega final com EPIs completos.',
    equipmentIds: ['eq-andaime-150', 'eq-esmerilhadeira-7', 'eq-lavadora-pressao'],
    warehouseIds: ['wh-cinto-paraquedista', 'wh-disco-aco-7', 'wh-oculos-ampla-visao'],
  },
];

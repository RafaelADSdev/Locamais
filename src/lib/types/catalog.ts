export type RentalPeriod = 'diaria' | 'semanal' | 'quinzenal' | 'mensal';

export type PowerType = '220v' | 'combustao' | 'estrutural' | 'bivolt';

export type EquipmentImageKey =
  | 'concretagem'
  | 'andaimes'
  | 'escoramento'
  | 'compactacao'
  | 'demolicao'
  | 'ferramentas-eletricas'
  | 'geradores-e-bombas'
  | 'elevacao-e-movimentacao';

export type QuoteStream = 'locacao' | 'armazem';

export interface EquipmentCategory {
  slug: string;
  bayCode: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroSummary: string;
  imageKey: EquipmentImageKey;
  imageAlt: string;
  highlights: string[];
  siteChecklist: string[];
  recommendedWarehouseSlugs: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export interface EquipmentItem {
  id: string;
  code: string;
  categorySlug: string;
  name: string;
  powerType?: PowerType;
  powerLabel?: string;
  capacityOrPower?: string;
  weightOrReach?: string;
  application: string;
  defaultPeriod: RentalPeriod;
  observations?: string[];
  featuredOnHome?: boolean;
  imageUrl?: string;
}

export type WarehouseDepartmentSlug =
  | 'abrasivos-e-corte'
  | 'epis-e-seguranca'
  | 'ferramentas-manuais'
  | 'eletrica-e-hidraulica'
  | 'apoio-e-consumiveis';

export interface WarehouseDepartment {
  slug: WarehouseDepartmentSlug;
  corridorCode: string;
  title: string;
  summary: string;
}

export interface WarehouseItem {
  id: string;
  slug: string;
  code: string;
  departmentSlug: WarehouseDepartmentSlug;
  name: string;
  unitLabel: string;
  specLabel: string;
  application: string;
  observations?: string[];
  featuredOnHome?: boolean;
  imageUrl?: string;
}

export interface WorkStage {
  id: string;
  slug: string;
  label: string;
  phaseTitle: string;
  objective: string;
  equipmentIds: string[];
  warehouseIds: string[];
}

export interface QuoteItem {
  id: string;
  stream: QuoteStream;
  code: string;
  name: string;
  categoryLabel: string;
  specLabel: string;
  quantity: number;
  unitLabel: string;
  rentalPeriod?: RentalPeriod;
}

export interface QuoteCustomerContext {
  contactName: string;
  companyOrDoc: string;
  cityZone: string;
  fulfillment: 'entrega' | 'retirada';
  notes: string;
}

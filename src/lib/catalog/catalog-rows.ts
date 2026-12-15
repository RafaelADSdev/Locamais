import { EQUIPMENT_ITEMS } from '../data/equipment.ts';
import { WAREHOUSE_ITEMS } from '../data/warehouse.ts';
import type { EquipmentItem, PowerType, RentalPeriod, WarehouseDepartmentSlug, WarehouseItem } from '../types/catalog.ts';

export type ProductRow = {
  id: string;
  code: string;
  name: string;
  application: string;
  observations: string[];
  image_path: string | null;
  featured_on_home: boolean;
  sort_order: number;
  revision: string;
  archived_at: string | null;
} & ({
  stream: 'locacao';
  group_slug: string;
  power_type: PowerType | null;
  power_label: string | null;
  capacity_or_power: string | null;
  weight_or_reach: string | null;
  rental_period: RentalPeriod;
  spec_label: null;
  unit_label: null;
  slug: null;
} | {
  stream: 'armazem';
  group_slug: WarehouseDepartmentSlug;
  power_type: null;
  power_label: null;
  capacity_or_power: null;
  weight_or_reach: null;
  rental_period: null;
  spec_label: string;
  unit_label: string;
  slug: string;
});

export type NewProductRow = ProductRow extends infer Row
  ? Row extends ProductRow ? Omit<Row, 'revision' | 'archived_at'> & { revision?: string } : never
  : never;

export type ProductFields = Pick<NewProductRow, 'code' | 'name' | 'application' | 'observations' | 'group_slug'
  | 'power_type' | 'power_label' | 'capacity_or_power' | 'weight_or_reach' | 'rental_period'
  | 'spec_label' | 'unit_label'>;

export function existingCatalogRows(): NewProductRow[] {
  return [
    ...EQUIPMENT_ITEMS.map((item, index): NewProductRow => ({
      id: item.id, code: item.code, name: item.name, application: item.application,
      observations: item.observations ?? [],
      stream: 'locacao', group_slug: item.categorySlug,
      image_path: null, featured_on_home: item.featuredOnHome ?? false, sort_order: index,
      power_type: item.powerType ?? null, power_label: item.powerLabel ?? null,
      capacity_or_power: item.capacityOrPower ?? null, weight_or_reach: item.weightOrReach ?? null,
      rental_period: item.defaultPeriod,
      spec_label: null, unit_label: null, slug: null,
    })),
    ...WAREHOUSE_ITEMS.map((item, index): NewProductRow => ({
      id: item.id, code: item.code, name: item.name, application: item.application,
      observations: item.observations ?? [],
      stream: 'armazem', group_slug: item.departmentSlug,
      image_path: null, featured_on_home: item.featuredOnHome ?? false, sort_order: index,
      power_type: null, power_label: null, capacity_or_power: null, weight_or_reach: null, rental_period: null,
      spec_label: item.specLabel, unit_label: item.unitLabel, slug: item.slug,
    })),
  ];
}

export function toEquipment(row: Extract<ProductRow, { stream: 'locacao' }>, imageUrl?: string): EquipmentItem {
  return {
    id: row.id, code: row.code, name: row.name, application: row.application,
    observations: row.observations,
    categorySlug: row.group_slug, powerType: row.power_type ?? undefined, powerLabel: row.power_label ?? undefined,
    capacityOrPower: row.capacity_or_power ?? undefined, weightOrReach: row.weight_or_reach ?? undefined,
    defaultPeriod: row.rental_period, featuredOnHome: row.featured_on_home, imageUrl,
  };
}

export function toWarehouse(row: Extract<ProductRow, { stream: 'armazem' }>, imageUrl?: string): WarehouseItem {
  return {
    id: row.id, code: row.code, name: row.name, application: row.application,
    observations: row.observations,
    departmentSlug: row.group_slug, slug: row.slug, unitLabel: row.unit_label,
    specLabel: row.spec_label, featuredOnHome: row.featured_on_home, imageUrl,
  };
}

import type { ImageMetadata } from 'astro';
import type { EquipmentImageKey, EquipmentItem } from '@/lib/types/catalog';
import { EQUIPMENT_CATEGORIES } from '@/lib/data/equipment';

import heroYardImage from '@/assets/hero/expedicao-e-canteiro-recife.png';
import warehouseAisleImage from '@/assets/armazem/armazem-insumos-epis.png';

import concretagemImage from '@/assets/equipamentos/concretagem-betoneira-400l.png';
import andaimesImage from '@/assets/equipamentos/andaimes-e-acesso.png';
import escoramentoImage from '@/assets/equipamentos/escoramento-metalico.png';
import compactacaoImage from '@/assets/equipamentos/compactacao-e-solo.png';
import demolicaoImage from '@/assets/equipamentos/demolicao-e-perfuracao.png';
import ferramentasImage from '@/assets/equipamentos/ferramentas-eletricas-corte.png';
import geradoresImage from '@/assets/equipamentos/geradores-e-bombas.png';
import elevacaoImage from '@/assets/equipamentos/elevacao-e-movimentacao.png';

export const HERO_DEPOT_IMAGE = heroYardImage;
export const WAREHOUSE_AISLE_IMAGE = warehouseAisleImage;

const WAREHOUSE_PRODUCT_IMAGES = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/armazem/produtos/*.webp',
  { eager: true },
);

export function getWarehouseItemImage(slug: string): ImageMetadata | undefined {
  return WAREHOUSE_PRODUCT_IMAGES[`/src/assets/armazem/produtos/${slug}.webp`]?.default;
}

export const EQUIPMENT_CATEGORY_IMAGES: Record<EquipmentImageKey, ImageMetadata> = {
  concretagem: concretagemImage,
  andaimes: andaimesImage,
  escoramento: escoramentoImage,
  compactacao: compactacaoImage,
  demolicao: demolicaoImage,
  'ferramentas-eletricas': ferramentasImage,
  'geradores-e-bombas': geradoresImage,
  'elevacao-e-movimentacao': elevacaoImage,
};

/**
 * Foto de produto por item: src/assets/equipamentos/produtos/<id sem "eq-">.png
 * Ex.: eq-betoneira-400l -> produtos/betoneira-400l.png
 */
const PRODUCT_IMAGE_MODULES = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/equipamentos/produtos/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

const PRODUCT_IMAGES = new Map<string, ImageMetadata>(
  Object.entries(PRODUCT_IMAGE_MODULES).map(([path, mod]) => [
    path.split('/').pop()!.replace(/\.[^.]+$/, ''),
    mod.default,
  ]),
);

/** Foto do produto; cai na foto da linha (categoria) se o item ainda não tiver foto própria. */
export function getEquipmentItemImage(item: EquipmentItem) {
  const own = PRODUCT_IMAGES.get(item.id.replace(/^eq-/, ''));
  if (own) return { src: own, alt: item.name, isCategoryImage: false };

  const category = EQUIPMENT_CATEGORIES.find((c) => c.slug === item.categorySlug);
  if (!category) return undefined;

  return {
    src: EQUIPMENT_CATEGORY_IMAGES[category.imageKey],
    alt: category.imageAlt,
    isCategoryImage: true,
  };
}

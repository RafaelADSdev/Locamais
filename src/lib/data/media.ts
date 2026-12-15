import type { ImageMetadata } from 'astro';
import type { EquipmentImageKey } from '@/lib/types/catalog';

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

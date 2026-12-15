import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { EQUIPMENT_CATEGORIES, RENTAL_PERIOD_LABELS } from '@/lib/data/equipment';
import { getEquipmentItemImage, getWarehouseItemImage } from '@/lib/data/media';
import { WAREHOUSE_DEPARTMENTS } from '@/lib/data/warehouse';
import type { PowerType, QuoteStream, WarehouseDepartmentSlug } from '@/lib/types/catalog';
import { isRentalPeriod } from '@/lib/orcamento/whatsapp-quote';
import type { AdminClient } from './admin-session';
import type { NewProductRow, ProductFields, ProductRow } from './catalog-rows';
import { toEquipment } from './catalog-rows';
import { PRODUCT_IMAGES_BUCKET, productImageUrl } from './catalog-server';

export const POWER_OPTIONS: Record<PowerType, string> = {
  '220v': '220 V', bivolt: 'Bivolt', combustao: 'Combustão', estrutural: 'Estrutural / manual',
};

export const STREAM_LABEL: Record<QuoteStream, string> = { locacao: 'Locação', armazem: 'Armazém' };
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_OBSERVATIONS = 12;
export const MAX_OBSERVATION_LENGTH = 240;

export function productGroupTitle(row: ProductRow) {
  const groups = row.stream === 'locacao' ? EQUIPMENT_CATEGORIES : WAREHOUSE_DEPARTMENTS;
  return groups.find(({ slug }) => slug === row.group_slug)?.title ?? STREAM_LABEL[row.stream];
}

export function adminProductPicture(row: ProductRow) {
  const uploaded = productImageUrl(row.image_path);
  if (uploaded) return { src: uploaded, isCategoryImage: false };
  if (row.stream === 'locacao') return getEquipmentItemImage(toEquipment(row));

  const warehouseImage = getWarehouseItemImage(row.slug);
  return warehouseImage ? { src: warehouseImage, isCategoryImage: false } : undefined;
}

export class ProductInputError extends Error {}

function field(form: FormData, name: string, max: number, label: string, required = false) {
  const value = String(form.get(name) ?? '').trim();
  if (value.length > max || (required && !value)) {
    throw new ProductInputError(`Confira o campo ${label.toLowerCase()}.`);
  }
  return value;
}

function readObservations(form: FormData, previous: string[] = []) {
  if (!form.has('observations_present')) return previous;

  const observations = form.getAll('observation')
    .filter((value): value is string => typeof value === 'string')
    .map((value) => value.trim()).filter(Boolean);
  if (observations.length > MAX_OBSERVATIONS) {
    throw new ProductInputError(`Adicione até ${MAX_OBSERVATIONS} observações por produto.`);
  }
  if (observations.some((value) => value.length > MAX_OBSERVATION_LENGTH)) {
    throw new ProductInputError(`Cada observação pode ter até ${MAX_OBSERVATION_LENGTH} caracteres.`);
  }
  return observations;
}

function parseProduct(form: FormData, stream: QuoteStream, id: string, previousObservations?: string[]): NewProductRow {
  const code = field(form, 'code', 32, 'Código', true).toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9_-]{0,31}$/.test(code)) {
    throw new ProductInputError('Use letras, números, hífen ou sublinhado no código.');
  }
  const product = {
    id, code, image_path: null, featured_on_home: false, sort_order: 1000,
    name: field(form, 'name', 160, 'Nome', true),
    application: field(form, 'application', 1000, 'Descrição', true),
    observations: readObservations(form, previousObservations),
  };

  if (stream === 'locacao') {
    const group = EQUIPMENT_CATEGORIES.find(({ slug }) => slug === form.get('equipment-group'));
    const power = String(form.get('power_type') ?? '');
    const rentalPeriod = form.get('rental_period');
    if (!group) throw new ProductInputError('Escolha uma linha de equipamentos.');
    if ((power && !Object.hasOwn(POWER_OPTIONS, power)) || !isRentalPeriod(rentalPeriod)) {
      throw new ProductInputError(`Confira a alimentação e o ciclo sugerido (${Object.values(RENTAL_PERIOD_LABELS).join(', ')}).`);
    }
    return {
      ...product, stream, group_slug: group.slug, power_type: (power || null) as PowerType | null,
      power_label: field(form, 'power_label', 160, 'Alimentação') || null,
      capacity_or_power: field(form, 'capacity_or_power', 160, 'Capacidade') || null,
      weight_or_reach: field(form, 'weight_or_reach', 160, 'Operação') || null,
      rental_period: rentalPeriod, spec_label: null, unit_label: null, slug: null,
    };
  }

  const group = WAREHOUSE_DEPARTMENTS.find(({ slug }) => slug === form.get('warehouse-group'));
  if (!group) throw new ProductInputError('Escolha um corredor do armazém.');
  return {
    ...product, stream, group_slug: group.slug as WarehouseDepartmentSlug,
    spec_label: field(form, 'spec_label', 240, 'Especificação', true),
    unit_label: field(form, 'unit_label', 72, 'Unidade de venda', true),
    slug: id, power_type: null, power_label: null, capacity_or_power: null, weight_or_reach: null, rental_period: null,
  };
}

async function normalizePicture(upload: File) {
  if (upload.size > MAX_IMAGE_BYTES) throw new ProductInputError('Envie uma foto de até 8 MB.');
  try {
    const image = sharp(Buffer.from(await upload.arrayBuffer()), { limitInputPixels: 40_000_000 });
    const { format } = await image.metadata();
    if (format !== 'jpeg' && format !== 'png' && format !== 'webp') throw new Error('Formato inválido');
    return await image.rotate().resize({ width: 1400, height: 1100, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84 }).toBuffer();
  } catch {
    throw new ProductInputError('Escolha uma imagem JPG, PNG ou WebP válida, de até 40 megapixels.');
  }
}

export async function saveProduct(client: AdminClient, form: FormData, existing?: ProductRow) {
  const stream = existing?.stream ?? form.get('stream');
  if (stream !== 'locacao' && stream !== 'armazem') throw new ProductInputError('Escolha Locação ou Armazém.');
  if (existing && existing.revision !== form.get('revision')) {
    throw new ProductInputError('Este produto foi atualizado em outra sessão. Atualize a página para editar a versão mais recente.');
  }

  const product = parseProduct(form, stream, existing?.id ?? `produto-${randomUUID()}`, existing?.observations);
  const upload = form.get('picture');
  const hasFile = upload instanceof File && upload.size > 0;
  if (!existing && !hasFile) throw new ProductInputError('Adicione uma foto do produto.');

  const storage = client.storage.from(PRODUCT_IMAGES_BUCKET);
  let imagePath = existing?.image_path ?? null;
  let newPath: string | undefined;
  if (hasFile) {
    const image = await normalizePicture(upload);
    newPath = `${randomUUID()}.webp`;
    const { error } = await storage.upload(newPath, image, { contentType: 'image/webp', upsert: false });
    if (error) throw new ProductInputError('Não foi possível enviar a foto. Tente novamente.');
    imagePath = newPath;
  }

  const { id, stream: _stream, featured_on_home: _featured, sort_order: _sort, slug: _slug, ...fields } = product;
  const changes: ProductFields & Pick<ProductRow, 'image_path' | 'revision'> = {
    ...fields, image_path: imagePath, revision: randomUUID(),
  };
  const table = client.from('locamais_products');
  const result = await (existing
    ? table.update(changes).eq('id', id).eq('revision', existing.revision).is('archived_at', null).select('id').maybeSingle()
    : table.insert({ ...product, image_path: imagePath }).select('id').single());

  if (result.error || !result.data) {
    // O Storage só limpa fotos sem referência. Em falhas de rede, a gravação pode ter chegado ao banco.
    if (newPath && result.status >= 200 && result.status < 500) await storage.remove([newPath]);
    if (result.error?.code === '23505') throw new ProductInputError('Já existe um produto com esse código.');
    if (existing && !result.error) throw new ProductInputError('Este produto mudou durante a edição. Atualize a página e tente novamente.');
    throw new ProductInputError('Não foi possível confirmar a gravação. Confira o catálogo antes de tentar novamente.');
  }

  if (newPath && existing?.image_path) await storage.remove([existing.image_path]);
  return id;
}

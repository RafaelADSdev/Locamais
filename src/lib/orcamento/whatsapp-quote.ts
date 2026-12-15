import { COMPANY } from '@/lib/data/company';
import { RENTAL_PERIOD_LABELS } from '@/lib/data/equipment';
import type { QuoteCustomerContext, QuoteItem, RentalPeriod } from '@/lib/types/catalog';

export const QUOTE_STORAGE_KEY = 'locamais:quote:v1';
export const QUOTE_CONTEXT_STORAGE_KEY = 'locamais:quote-context:v1';
export const QUOTE_UPDATED_EVENT = 'locamais:quote-updated';

export const DEFAULT_QUOTE_CONTEXT: QuoteCustomerContext = {
  contactName: '',
  companyOrDoc: '',
  cityZone: 'Recife Norte, Arruda e Centro',
  fulfillment: 'entrega',
  notes: '',
};

export function createEmptyQuoteContext(): QuoteCustomerContext {
  return { ...DEFAULT_QUOTE_CONTEXT };
}

export function sanitizeQuantity(value: number): number {
  if (!Number.isFinite(value) || value < 1) return 1;
  return Math.min(999, Math.floor(value));
}

export function isRentalPeriod(value: unknown): value is RentalPeriod {
  return value === 'diaria' || value === 'semanal' || value === 'quinzenal' || value === 'mensal';
}

export function formatWhatsAppQuoteMessage(
  items: QuoteItem[],
  context: QuoteCustomerContext,
): string {
  const rentalItems = items.filter((item) => item.stream === 'locacao');
  const warehouseItems = items.filter((item) => item.stream === 'armazem');

  const lines: string[] = [
    '*ROMANEIO DE COTAÇÃO - LOCAMAIS EQUIPAMENTOS & ARMAZÉM*',
    '',
  ];

  if (rentalItems.length > 0) {
    lines.push('*[LOCAÇÃO DE EQUIPAMENTOS]*');
    for (const item of rentalItems) {
      const periodText = item.rentalPeriod ? RENTAL_PERIOD_LABELS[item.rentalPeriod] : 'A definir';
      lines.push(
        `- ${item.quantity}x ${item.name} (${item.code}) | Período: ${periodText} | ${item.specLabel}`,
      );
    }
    lines.push('');
  }

  if (warehouseItems.length > 0) {
    lines.push('*[ARMAZÉM DE CONSTRUÇÃO & EPIs]*');
    for (const item of warehouseItems) {
      lines.push(
        `- ${item.quantity} ${item.unitLabel} de ${item.name} (${item.code}) | ${item.specLabel}`,
      );
    }
    lines.push('');
  }

  if (items.length === 0) {
    lines.push('Olá! Gostaria de solicitar um orçamento de locação e materiais para minha obra.');
    lines.push('');
  }

  lines.push('*[DADOS DA OBRA / RETIRADA]*');
  if (context.contactName.trim()) {
    lines.push(`Solicitante: ${context.contactName.trim()}`);
  }
  if (context.companyOrDoc.trim()) {
    lines.push(`Empresa / CPF / CNPJ: ${context.companyOrDoc.trim()}`);
  }
  lines.push(
    `Modalidade: ${
      context.fulfillment === 'entrega'
        ? 'Entrega programada em obra'
        : `Retirada no balcão (${COMPANY.streetAddress}, Arruda)`
    }`,
  );
  if (context.cityZone.trim()) {
    lines.push(`Região / Bairro: ${context.cityZone.trim()}`);
  }
  if (context.notes.trim()) {
    lines.push(`Observações: ${context.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildQuoteWhatsAppUrl(
  items: QuoteItem[],
  context: QuoteCustomerContext,
): string {
  const text = formatWhatsAppQuoteMessage(items, context);
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

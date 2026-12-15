import {
  DEFAULT_QUOTE_CONTEXT,
  QUOTE_CONTEXT_STORAGE_KEY,
  QUOTE_STORAGE_KEY,
  QUOTE_UPDATED_EVENT,
  isRentalPeriod,
  sanitizeQuantity,
} from '@/lib/orcamento/whatsapp-quote';
import type { QuoteCustomerContext, QuoteItem, RentalPeriod } from '@/lib/types/catalog';

function dispatchQuoteChanged(items: QuoteItem[]): void {
  window.dispatchEvent(
    new CustomEvent(QUOTE_UPDATED_EVENT, {
      detail: { items, totalUnits: items.reduce((sum, item) => sum + item.quantity, 0) },
    }),
  );
}

export function readQuoteItems(): QuoteItem[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is QuoteItem =>
          Boolean(entry) &&
          typeof entry.id === 'string' &&
          typeof entry.name === 'string' &&
          (entry.stream === 'locacao' || entry.stream === 'armazem'),
      )
      .map((entry) => ({
        ...entry,
        quantity: sanitizeQuantity(Number(entry.quantity || 1)),
        rentalPeriod:
          entry.stream === 'locacao'
            ? isRentalPeriod(entry.rentalPeriod)
              ? entry.rentalPeriod
              : 'diaria'
            : undefined,
      }));
  } catch {
    return [];
  }
}

export function writeQuoteItems(items: QuoteItem[]): void {
  try {
    window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage indisponível em modo privado restrito; mantém fluxo em memória.
  }
  dispatchQuoteChanged(items);
}

export function addQuoteItem(incoming: Omit<QuoteItem, 'quantity'> & { quantity?: number }): QuoteItem[] {
  const items = readQuoteItems();
  const addQty = sanitizeQuantity(incoming.quantity ?? 1);
  const existingIndex = items.findIndex((item) => item.id === incoming.id);

  if (existingIndex >= 0) {
    const existing = items[existingIndex];
    items[existingIndex] = {
      ...existing,
      quantity: sanitizeQuantity(existing.quantity + addQty),
      rentalPeriod: incoming.rentalPeriod ?? existing.rentalPeriod,
    };
  } else {
    items.push({
      ...incoming,
      quantity: addQty,
    });
  }

  writeQuoteItems(items);
  return items;
}

export function addMultipleQuoteItems(
  incomingList: Array<Omit<QuoteItem, 'quantity'> & { quantity?: number }>,
): QuoteItem[] {
  const items = readQuoteItems();

  for (const incoming of incomingList) {
    const addQty = sanitizeQuantity(incoming.quantity ?? 1);
    const existingIndex = items.findIndex((item) => item.id === incoming.id);
    if (existingIndex >= 0) {
      const existing = items[existingIndex];
      items[existingIndex] = {
        ...existing,
        quantity: sanitizeQuantity(existing.quantity + addQty),
      };
    } else {
      items.push({
        ...incoming,
        quantity: addQty,
      });
    }
  }

  writeQuoteItems(items);
  return items;
}

export function updateQuoteItemQuantity(id: string, nextQty: number): QuoteItem[] {
  const items = readQuoteItems();
  if (nextQty <= 0) {
    const filtered = items.filter((item) => item.id !== id);
    writeQuoteItems(filtered);
    return filtered;
  }
  const updated = items.map((item) =>
    item.id === id ? { ...item, quantity: sanitizeQuantity(nextQty) } : item,
  );
  writeQuoteItems(updated);
  return updated;
}

export function updateQuoteItemPeriod(id: string, period: RentalPeriod): QuoteItem[] {
  const items = readQuoteItems().map((item) =>
    item.id === id && item.stream === 'locacao' ? { ...item, rentalPeriod: period } : item,
  );
  writeQuoteItems(items);
  return items;
}

export function removeQuoteItem(id: string): QuoteItem[] {
  const filtered = readQuoteItems().filter((item) => item.id !== id);
  writeQuoteItems(filtered);
  return filtered;
}

export function clearQuoteItems(): void {
  writeQuoteItems([]);
}

export function readQuoteContext(): QuoteCustomerContext {
  try {
    const raw = window.localStorage.getItem(QUOTE_CONTEXT_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_QUOTE_CONTEXT };
    const parsed = JSON.parse(raw) as Partial<QuoteCustomerContext>;
    return {
      contactName: typeof parsed.contactName === 'string' ? parsed.contactName : '',
      companyOrDoc: typeof parsed.companyOrDoc === 'string' ? parsed.companyOrDoc : '',
      cityZone: typeof parsed.cityZone === 'string' && parsed.cityZone ? parsed.cityZone : DEFAULT_QUOTE_CONTEXT.cityZone,
      fulfillment: parsed.fulfillment === 'retirada' ? 'retirada' : 'entrega',
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return { ...DEFAULT_QUOTE_CONTEXT };
  }
}

export function writeQuoteContext(context: QuoteCustomerContext): void {
  try {
    window.localStorage.setItem(QUOTE_CONTEXT_STORAGE_KEY, JSON.stringify(context));
  } catch {
    // Ignore storage error
  }
}

import type { Order, OrderItem } from './order';

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  customerId?: string;
  items?: OrderItem[];
  status?: string;
  expectedVersion: number;
}

export interface PageRequest {
  cursor?: string;
  limit?: number;
}

export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

export interface DeleteOrderResult {
  orderId: string;
  deleted: boolean;
}

export interface NormalizedPageRequest {
  cursor?: string;
  limit: number;
}

export const DEFAULT_ORDER_PAGE_SIZE = 20;
export const MAX_ORDER_PAGE_SIZE = 100;

function validateOrderItems(items: readonly OrderItem[], fieldName: string): string[] {
  const errors: string[] = [];

  if (items.length === 0) {
    return [`${fieldName} debe contener al menos un producto.`];
  }

  items.forEach((item, index) => {
    if (!item.productId.trim()) {
      errors.push(`${fieldName}[${index}].productId es obligatorio.`);
    }
    if (!item.productName.trim()) {
      errors.push(`${fieldName}[${index}].productName es obligatorio.`);
    }
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      errors.push(`${fieldName}[${index}].quantity debe ser un entero positivo.`);
    }
    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      errors.push(`${fieldName}[${index}].unitPrice debe ser un valor no negativo.`);
    }
  });

  return errors;
}

export function validateCreateOrderInput(input: CreateOrderInput): string[] {
  const errors: string[] = [];

  if (!input.customerId.trim()) {
    errors.push('customerId es obligatorio.');
  }

  return errors.concat(validateOrderItems(input.items, 'items'));
}

export function validateUpdateOrderInput(input: UpdateOrderInput): string[] {
  const errors: string[] = [];

  if (!Number.isInteger(input.expectedVersion) || input.expectedVersion < 1) {
    errors.push('expectedVersion debe ser un entero positivo.');
  }

  if (input.customerId !== undefined && !input.customerId.trim()) {
    errors.push('customerId no puede estar vacío cuando se envía.');
  }

  if (input.status !== undefined && !input.status.trim()) {
    errors.push('status no puede estar vacío cuando se envía.');
  }

  if (input.items !== undefined) {
    errors.push(...validateOrderItems(input.items, 'items'));
  }

  if (
    input.customerId === undefined &&
    input.items === undefined &&
    input.status === undefined
  ) {
    errors.push('La actualización debe incluir customerId, items o status.');
  }

  return errors;
}

export function normalizePageRequest(request: PageRequest = {}): NormalizedPageRequest {
  const requestedLimit = request.limit ?? DEFAULT_ORDER_PAGE_SIZE;
  const normalizedLimit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(Math.trunc(requestedLimit), 1), MAX_ORDER_PAGE_SIZE)
    : DEFAULT_ORDER_PAGE_SIZE;
  const normalizedCursor = request.cursor?.trim();

  return normalizedCursor
    ? { cursor: normalizedCursor, limit: normalizedLimit }
    : { limit: normalizedLimit };
}
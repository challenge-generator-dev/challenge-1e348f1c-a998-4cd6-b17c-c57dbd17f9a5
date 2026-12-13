import type { OrderPage, PageRequest } from '../../../../shared/models/order-inputs';

/**
 * Puerto de salida para recuperar páginas de pedidos mediante cursor.
 * Las implementaciones conservan el cursor vigente y ocultan los detalles del transporte.
 */
export interface OrderPageApiPort {
  listOrders(request?: PageRequest): Promise<OrderPage>;
}

export const ORDER_PAGE_API_PORT = Symbol.for('orders.page-api-port');

export type OrderPageApiPortToken = typeof ORDER_PAGE_API_PORT;

export function isOrderPageApiPort(value: unknown): value is OrderPageApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { listOrders?: unknown };
  return typeof candidate.listOrders === 'function';
}
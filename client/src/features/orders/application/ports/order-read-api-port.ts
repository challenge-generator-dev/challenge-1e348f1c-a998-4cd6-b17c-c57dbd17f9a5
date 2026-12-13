import type { Order } from '../../../../shared/models/order';

/**
 * Puerto de salida para recuperar un pedido por su identificador público.
 * La capa de aplicación desconoce si la implementación usa HTTP, caché o un doble de pruebas.
 */
export interface OrderReadApiPort {
  getOrder(orderId: string): Promise<Order>;
}

export const ORDER_READ_API_PORT = Symbol.for('orders.read-api-port');

export type OrderReadApiPortToken = typeof ORDER_READ_API_PORT;

export function isOrderReadApiPort(value: unknown): value is OrderReadApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { getOrder?: unknown };
  return typeof candidate.getOrder === 'function';
}
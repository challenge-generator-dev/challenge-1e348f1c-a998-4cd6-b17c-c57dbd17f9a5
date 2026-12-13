import type { CreateOrderInput } from '../../../../shared/models/order-inputs';
import type { Order } from '../../../../shared/models/order';

/**
 * Puerto de salida que aísla la creación de pedidos del mecanismo de transporte.
 * Los adaptadores pueden implementarlo mediante HTTP sin exponer esa decisión a la UI.
 */
export interface OrderCreationApiPort {
  createOrder(input: CreateOrderInput): Promise<Order>;
}

export const ORDER_CREATION_API_PORT = Symbol.for('orders.creation-api-port');

export type OrderCreationApiPortToken = typeof ORDER_CREATION_API_PORT;

export function isOrderCreationApiPort(value: unknown): value is OrderCreationApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { createOrder?: unknown };
  return typeof candidate.createOrder === 'function';
}
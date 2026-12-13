import type { UpdateOrderInput } from '../../../../shared/models/order-inputs';
import type { Order } from '../../../../shared/models/order';

/**
 * Puerto de salida para actualizar un pedido existente con control optimista de versión.
 * La capa de aplicación entrega el identificador y los cambios; el adaptador resuelve el transporte.
 */
export interface OrderUpdateApiPort {
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
}

export const ORDER_UPDATE_API_PORT = Symbol.for('orders.update-api-port');

export type OrderUpdateApiPortToken = typeof ORDER_UPDATE_API_PORT;

export function isOrderUpdateApiPort(value: unknown): value is OrderUpdateApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { updateOrder?: unknown };
  return typeof candidate.updateOrder === 'function';
}
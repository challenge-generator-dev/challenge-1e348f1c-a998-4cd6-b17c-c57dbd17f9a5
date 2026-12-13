import type { DeleteOrderResult } from '../../../../shared/models/order-inputs';

/**
 * Puerto de salida para eliminar un pedido por su identificador público.
 * El resultado confirma si la orden existía y fue eliminada sin acoplar la UI al transporte.
 */
export interface OrderDeletionApiPort {
  deleteOrder(orderId: string): Promise<DeleteOrderResult>;
}

export const ORDER_DELETION_API_PORT = Symbol.for('orders.deletion-api-port');

export type OrderDeletionApiPortToken = typeof ORDER_DELETION_API_PORT;

export function isOrderDeletionApiPort(value: unknown): value is OrderDeletionApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { deleteOrder?: unknown };
  return typeof candidate.deleteOrder === 'function';
}
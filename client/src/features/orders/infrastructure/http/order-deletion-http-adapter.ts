import type { DeleteOrderResult } from '../../../../shared/models/order-inputs';
import type { OrderDeletionApiPort } from '../../application/ports/order-deletion-api-port';
import type { OrdersHttpApi } from './orders-http-api';

/**
 * Dependencia mínima requerida para eliminar una orden mediante HTTP.
 */
export type OrderDeletionHttpApi = Pick<OrdersHttpApi, 'deleteOrder'>;

/**
 * Implementa el puerto de eliminación delegando en el contrato HTTP del CRUD.
 * La confirmación y el bloqueo de envíos repetidos pertenecen a la capa de UI.
 */
export class OrderDeletionHttpAdapter implements OrderDeletionApiPort {
  private readonly api: OrderDeletionHttpApi;

  constructor(api: OrderDeletionHttpApi) {
    if (typeof api?.deleteOrder !== 'function') {
      throw new TypeError(
        'OrderDeletionHttpAdapter requiere una API que implemente deleteOrder().',
      );
    }

    this.api = api;
  }

  deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    return this.api.deleteOrder(orderId);
  }
}

export function createOrderDeletionHttpAdapter(
  api: OrderDeletionHttpApi,
): OrderDeletionHttpAdapter {
  return new OrderDeletionHttpAdapter(api);
}

export default OrderDeletionHttpAdapter;
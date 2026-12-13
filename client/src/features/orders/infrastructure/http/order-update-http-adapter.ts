import type { Order } from '../../../../shared/models/order';
import type { UpdateOrderInput } from '../../../../shared/models/order-inputs';
import type { OrderUpdateApiPort } from '../../application/ports/order-update-api-port';
import type { OrdersHttpApi } from './orders-http-api';

/**
 * Superficie mínima de OrdersHttpApi que necesita el adaptador. Mantener esta
 * dependencia estrecha permite sustituir el cliente real por un doble en pruebas.
 */
export type OrderUpdateHttpApi = Pick<OrdersHttpApi, 'updateOrder'>;

/**
 * Traduce el puerto de actualización de pedidos a la operación HTTP updateOrder.
 * No conoce componentes React ni detalles de persistencia del servidor.
 */
export class OrderUpdateHttpAdapter implements OrderUpdateApiPort {
  private readonly api: OrderUpdateHttpApi;

  constructor(api: OrderUpdateHttpApi) {
    if (typeof api?.updateOrder !== 'function') {
      throw new TypeError(
        'OrderUpdateHttpAdapter requiere una API que implemente updateOrder().',
      );
    }

    this.api = api;
  }

  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order> {
    return this.api.updateOrder(orderId, input);
  }
}

export function createOrderUpdateHttpAdapter(
  api: OrderUpdateHttpApi,
): OrderUpdateHttpAdapter {
  return new OrderUpdateHttpAdapter(api);
}

export default OrderUpdateHttpAdapter;
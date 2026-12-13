import type {
  OrderPage,
  PageRequest,
} from '../../../../shared/models/order-inputs';
import type { OrderPageApiPort } from '../../application/ports/order-page-api-port';
import type { OrdersHttpApi } from './orders-http-api';

/**
 * Superficie de transporte necesaria para recuperar páginas de órdenes.
 */
export type OrderPageHttpApi = Pick<OrdersHttpApi, 'listOrders'>;

/**
 * Adapta el puerto de paginación a la operación HTTP listOrders. Conserva el
 * cursor recibido por la UI para que el servidor determine la siguiente página.
 */
export class OrderPageHttpAdapter implements OrderPageApiPort {
  private readonly api: OrderPageHttpApi;

  constructor(api: OrderPageHttpApi) {
    if (typeof api?.listOrders !== 'function') {
      throw new TypeError(
        'OrderPageHttpAdapter requiere una API que implemente listOrders().',
      );
    }

    this.api = api;
  }

  listOrders(request: PageRequest = {}): Promise<OrderPage> {
    return this.api.listOrders(request);
  }
}

export function createOrderPageHttpAdapter(
  api: OrderPageHttpApi,
): OrderPageHttpAdapter {
  return new OrderPageHttpAdapter(api);
}

export default OrderPageHttpAdapter;
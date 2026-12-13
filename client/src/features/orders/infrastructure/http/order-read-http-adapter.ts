import type { Order } from '../../../../shared/models/order';
import type { OrderReadApiPort } from '../../application/ports/order-read-api-port';
import { ordersHttpApi, type OrdersHttpApi } from './orders-http-api';

export type OrderReadHttpGateway = Pick<OrdersHttpApi, 'getOrder'>;

export class OrderReadHttpAdapter implements OrderReadApiPort {
  private readonly api: OrderReadHttpGateway;

  constructor(api: OrderReadHttpGateway = ordersHttpApi) {
    this.api = api;
  }

  getOrder(orderId: string): Promise<Order> {
    return this.api.getOrder(orderId);
  }
}

export const orderReadHttpAdapter = new OrderReadHttpAdapter();
export const orderReadApi = orderReadHttpAdapter;
export const orderReadApiAdapter = orderReadHttpAdapter;

export function createOrderReadHttpAdapter(
  api: OrderReadHttpGateway = ordersHttpApi,
): OrderReadHttpAdapter {
  return new OrderReadHttpAdapter(api);
}

export default orderReadHttpAdapter;
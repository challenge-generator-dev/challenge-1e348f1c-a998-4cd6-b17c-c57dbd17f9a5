import type { Order } from '../../../../shared/models/order';
import type { CreateOrderInput } from '../../../../shared/models/order-inputs';
import type { OrderCreationApiPort } from '../../application/ports/order-creation-api-port';
import { ordersHttpApi, type OrdersHttpApi } from './orders-http-api';

export type OrderCreationHttpGateway = Pick<OrdersHttpApi, 'createOrder'>;

export class OrderCreationHttpAdapter implements OrderCreationApiPort {
  private readonly api: OrderCreationHttpGateway;

  constructor(api: OrderCreationHttpGateway = ordersHttpApi) {
    this.api = api;
  }

  createOrder(input: CreateOrderInput): Promise<Order> {
    return this.api.createOrder(input);
  }
}

export const orderCreationHttpAdapter = new OrderCreationHttpAdapter();
export const orderCreationApi = orderCreationHttpAdapter;
export const orderCreationApiAdapter = orderCreationHttpAdapter;

export function createOrderCreationHttpAdapter(
  api: OrderCreationHttpGateway = ordersHttpApi,
): OrderCreationHttpAdapter {
  return new OrderCreationHttpAdapter(api);
}

export default orderCreationHttpAdapter;
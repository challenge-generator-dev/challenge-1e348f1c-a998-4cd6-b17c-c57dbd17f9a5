import { OrderItem } from './order';
import { Order } from './order';

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  customerId?: string;
  items?: OrderItem[];
  status?: string;
  expectedVersion: number;
}

export { Order };
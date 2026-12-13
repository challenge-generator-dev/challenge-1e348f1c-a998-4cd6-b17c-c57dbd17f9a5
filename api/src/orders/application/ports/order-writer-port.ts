import { OrderItem } from '../../../domain/models/order-item';
import { Order } from '../../domain/models/order';
import { CreateOrderInput } from '../../domain/models/order-inputs';
import { UpdateOrderInput } from '../../domain/models/order-inputs';

export interface OrderWriterPort {
  createOrder(input: CreateOrderInput): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
}
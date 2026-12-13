// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderReadPort } from '../../application/ports/order-reader-port';
import { Order } from '../../domain/models/order';
import { OrderNotFoundError, OrderError as OrderValidationError } from '../../domain/errors/order-errors';

export class OrderReader {
    constructor(private readonly orderReadPort: OrderReadPort) {}

    async getById(orderId: string): Promise<Order> {
      throw new Error('TODO(reto): getById');
    }
}
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderDeletePort } from '../../application/ports/order-deleter-port';
import { DeleteOrderResult } from '../../domain/models/order';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderPersistenceError } from '../../domain/errors/order-errors';

export class OrderDeleter {
    constructor(private readonly orderDeletePort: OrderDeletePort) {}

    async delete(orderId: string): Promise<DeleteOrderResult> {
      throw new Error('TODO(reto): delete');
    }
}
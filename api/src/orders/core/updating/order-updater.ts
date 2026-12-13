// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderReadPort } from '../../application/ports/order-reader-port';
import { OrderUpdatePort } from '../../application/ports/order-updater-port';
import { UpdateOrderInput, Order } from '../../domain/models/order-inputs';
import { OrderNotFoundError, OrderConcurrencyError, OrderError as OrderValidationError } from '../../domain/errors/order-errors';

export class OrderUpdater {
    constructor(
        private readonly orderReadPort: OrderReadPort,
        private readonly orderUpdatePort: OrderUpdatePort
    ) {}

    async update(orderId: string, changes: UpdateOrderInput, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    private isValidTransition(currentStatus: string, newStatus: string): boolean {
      throw new Error('TODO(reto): isValidTransition');
    }
}
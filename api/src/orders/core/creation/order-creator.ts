// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderWriterPort } from '../../application/ports/order-writer-port';
import { CreateOrderInput, Order } from '../../domain/models/order-inputs';
import { OrderItem } from '../../domain/models/order';
import { OrderError as OrderValidationError, OrderPersistenceError } from '../../domain/errors/order-errors';
import { v4 as uuidv4 } from 'uuid';

export class OrderCreator {
    constructor(private readonly orderWriterPort: OrderWriterPort) {}

    async create(input: CreateOrderInput): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    private validateInput(input: CreateOrderInput): void {
      throw new Error('TODO(reto): validateInput');
    }

    private calculateTotal(items: OrderItem[]): number {
      throw new Error('TODO(reto): calculateTotal');
    }
}
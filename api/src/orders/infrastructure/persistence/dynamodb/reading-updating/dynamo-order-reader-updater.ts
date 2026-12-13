// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, GetItemCommand, UpdateItemCommand, ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { marshall, unmarshall } from '@aws-sdk/util-dynamodb';
import { Order } from '../../../../domain/models/order';
import { OrderReadPort } from '../../../../application/ports/order-reader-port';
import { OrderUpdatePort } from '../../../../application/ports/order-updater-port';
import { OrderNotFoundError, OrderConcurrencyError, OrderPersistenceError } from '../../../../domain/errors/order-errors';
import { DynamoOrderItem } from '../models/dynamo-order-item';
import { OrderItemMapper } from '../order-item-mapper';

export class DynamoOrderReaderUpdater implements OrderReadPort, OrderUpdatePort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string
    ) {}

    async getById(orderId: string): Promise<Order | null> {
      throw new Error('TODO(reto): getById');
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }
}
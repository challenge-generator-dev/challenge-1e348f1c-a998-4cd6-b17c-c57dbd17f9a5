// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, PutItemCommand, ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { marshall } from '@aws-sdk/util-dynamodb';
import { OrderWriterPort } from '../../../../application/ports/order-writer-port';
import { Order } from '../../../../domain/models/order';
import { DynamoOrderItem } from '../models/dynamo-order-item';
import { OrderItemMapper } from '../order-item-mapper';
import { OrderPersistenceError } from '../../../../domain/errors/order-errors';

export class DynamoOrderCreator implements OrderWriterPort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string
    ) {}

    async createOrder(order: Order): Promise<Order> {
      throw new Error('TODO(reto): createOrder');
    }
}
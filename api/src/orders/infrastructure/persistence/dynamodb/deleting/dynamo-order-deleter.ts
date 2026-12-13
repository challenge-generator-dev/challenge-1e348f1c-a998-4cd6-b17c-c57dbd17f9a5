// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, DeleteItemCommand } from '@aws-sdk/client-dynamodb';
import { OrderDeletePort } from '../../../../application/ports/order-deleter-port';
import { DeleteOrderResult } from '../../../../domain/models/order';
import { OrderPersistenceError } from '../../../../domain/errors/order-errors';
import { DynamoOrderReaderUpdater } from '../reading-updating/dynamo-order-reader-updater';

export class DynamoOrderDeleter implements OrderDeletePort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string
    ) {}

    async delete(orderId: string): Promise<DeleteOrderResult> {
      throw new Error('TODO(reto): delete');
    }
}
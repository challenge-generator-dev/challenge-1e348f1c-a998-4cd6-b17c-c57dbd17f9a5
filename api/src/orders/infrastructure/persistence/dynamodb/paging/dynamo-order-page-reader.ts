// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, QueryCommand } from '@aws-sdk/client-dynamodb';
import { OrderPagePort } from '../../../../application/ports/order-page-port';
import { OrderPage, PageRequest } from '../../../../domain/models/order-page';
import { OrderItemMapper } from '../order-item-mapper';
import { DynamoOrderItem } from '../models/dynamo-order-item';
import { OrderPersistenceError } from '../../../../domain/errors/order-errors';
import { DynamoOrderReaderUpdater } from '../reading-updating/dynamo-order-reader-updater';

export class DynamoOrderPageReader implements OrderPagePort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string,
        private readonly indexName: string
    ) {}

    async getPage(request: PageRequest): Promise<OrderPage> {
      throw new Error('TODO(reto): getPage');
    }
}
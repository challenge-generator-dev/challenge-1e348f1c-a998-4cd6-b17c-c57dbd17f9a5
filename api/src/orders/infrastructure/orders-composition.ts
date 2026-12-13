// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderCreator } from '../core/creation/order-creator';
import { OrderDeleter } from '../core/deletion/order-deleter';
import { OrderPageReader } from '../core/paging/order-page-reader';
import { OrderReader } from '../core/reading/order-reader';
import { OrderUpdater } from '../core/updating/order-updater';
import { DynamoOrderDeleter } from './persistence/dynamodb/deleting/dynamo-order-deleter';
import { DynamoOrderPageReader } from './persistence/dynamodb/paging/dynamo-order-page-reader';
import { DynamoDbClient } from './persistence/dynamodb/dynamo-db-client';
import { config, validateConfig } from '../../config/env';
import { OrderWriterPort } from '../../orders/application/ports/order-writer-port';
import { OrderPagePort } from '../../orders/application/ports/order-page-port';

export class OrdersComposition {
    private readonly config: typeof config;
    private readonly dynamoDbClient: DynamoDBClient;
    private readonly dynamoDocClient: DynamoDBDocumentClient;

    constructor() {
        validateConfig();
        this.config = config;
        this.dynamoDbClient = DynamoDbClient.getClient(config);
        this.dynamoDocClient = DynamoDbClient.getDocumentClient(config);
    }

    createOrderCreator(): OrderCreator {
        const orderWriterPort: OrderWriterPort = new DynamoOrderReaderUpdater(
            this.dynamoDocClient,
            this.config.dynamodbTable
        );
        return new OrderCreator(orderWriterPort);
    }

    createOrderReader(): OrderReader {
      throw new Error('TODO(reto): createOrderReader');
    }

    createOrderUpdater(): OrderUpdater {
      throw new Error('TODO(reto): createOrderUpdater');
    }

    createOrderDeleter(): OrderDeleter {
        const dynamoOrderDeleter = new DynamoOrderDeleter(
            this.dynamoDocClient,
            this.config.dynamodbTable
        );
        return new OrderDeleter(dynamoOrderDeleter);
    }

    createOrderPageReader(): OrderPageReader {
        const orderPagePort: OrderPagePort = new DynamoOrderPageReader(
            this.dynamoDocClient,
            this.config.dynamodbTable,
            this.config.dynamodbIndex
        );
        return new OrderPageReader(orderPagePort);
    }
}

export function createOrdersServices(): OrdersComposition {
    return new OrdersComposition();
}
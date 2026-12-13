import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { AppConfig } from '../../../../config/env';

export class DynamoDbClient {
    private static clientInstance: DynamoDBClient;
    private static docClientInstance: DynamoDBDocumentClient;

    static getClient(config: AppConfig): DynamoDBClient {
        if (!DynamoDbClient.clientInstance) {
            DynamoDbClient.clientInstance = new DynamoDBClient({
                region: config.region,
                endpoint: config.dynamodbEndpoint,
                credentials: {
                    accessKeyId: 'dummy',
                    secretAccessKey: 'dummy'
                }
            });
        }
        return DynamoDbClient.clientInstance;
    }

    static getDocumentClient(config: AppConfig): DynamoDBDocumentClient {
        if (!DynamoDbClient.docClientInstance) {
            const client = DynamoDbClient.getClient(config);
            DynamoDbClient.docClientInstance = DynamoDBDocumentClient.from(client);
        }
        return DynamoDbClient.docClientInstance;
    }
}
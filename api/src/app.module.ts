import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { OrderCreator } from './orders/core/creation/order-creator';
import { DynamoOrderCreator } from './orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator';
import { OrderReader } from './orders/core/reading/order-reader';
import { OrderUpdater } from './orders/core/updating/order-updater';
import { DynamoOrderReaderUpdater } from './orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater';
import { OrderDeleter } from './orders/core/deletion/order-deleter';
import { DynamoOrderDeleter } from './orders/infrastructure/persistence/dynamodb/deleting/dynamo-order-deleter';
import { OrderPageReader } from './orders/core/paging/order-page-reader';
import { DynamoOrderPageReader } from './orders/infrastructure/persistence/dynamodb/paging/dynamo-order-page-reader';
import { OrdersRouter } from './http/orders-router';
import { HttpErrorHandler } from './http/http-error-handler';
import { envSchema } from './config/env';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (config) => envSchema.parse(config),
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [
    {
      provide: 'DynamoDBClient',
      useFactory: (configService: ConfigService) => {
        const client = new DynamoDBClient({
          region: configService.get<string>('AWS_REGION') || 'us-east-1',
          endpoint: configService.get<string>('DYNAMODB_ENDPOINT') || undefined,
        });
        return DynamoDBDocumentClient.from(client);
      },
      inject: [ConfigService],
    },
    {
      provide: 'OrderWriterPort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderCreator(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderReadPort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderReaderUpdater(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderUpdatePort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderReaderUpdater(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderDeletePort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderDeleter(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderPagePort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderPageReader(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table',
          configService.get<string>('DYNAMODB_INDEX') || 'orders-by-created-at'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    OrderCreator,
    OrderReader,
    OrderUpdater,
    OrderDeleter,
    OrderPageReader,
    OrdersRouter,
    HttpErrorHandler,
  ],
  exports: [OrdersRouter],
})
export class AppModule {}
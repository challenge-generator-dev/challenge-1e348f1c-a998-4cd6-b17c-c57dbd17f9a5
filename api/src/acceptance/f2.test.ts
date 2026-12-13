import { DynamoOrderReaderUpdater } from '../../src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater';
import { OrderReader } from '../../src/orders/core/reading/order-reader';
import { OrderUpdater } from '../../src/orders/core/updating/order-updater';
import { Order } from '../../src/orders/domain/models/order';
import { OrderNotFoundError, OrderConcurrencyError, OrderPersistenceError } from '../../src/orders/domain/errors/order-errors';
import { DynamoDBClient, GetItemCommand, UpdateItemCommand, ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { mockClient } from 'aws-sdk-client-mock';
import 'aws-sdk-client-mock-jest';

describe('Fase 2 - Lectura y actualización de órdenes', () => {
    const dynamoMock = mockClient(DynamoDBClient);
    const tableName = 'orders-table';
    const dynamoOrderReaderUpdater = new DynamoOrderReaderUpdater(dynamoMock as unknown as DynamoDBClient, tableName);
    const orderReader = new OrderReader(dynamoOrderReaderUpdater);
    const orderUpdater = new OrderUpdater(dynamoOrderReaderUpdater, dynamoOrderReaderUpdater);

    beforeEach(() => {
        dynamoMock.reset();
    });

    describe('DynamoOrderReaderUpdater', () => {
        const mockOrderItem = {
            orderId: 'order-123',
            customerId: 'customer-456',
            items: [{ productId: 'prod-789', productName: 'Laptop', quantity: 1, unitPrice: 999.99 }],
            status: 'CREATED',
            total: 999.99,
            version: 1,
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z'
        };

        it('lee y mapea el item', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            const result = await dynamoOrderReaderUpdater.getById('order-123');
            expect(result).toEqual(mockOrderItem);
            expect(dynamoMock).toHaveReceivedCommandWith(GetItemCommand, {
                TableName: tableName,
                Key: { orderId: { S: 'order-123' } }
            });
        });

        it('actualiza con condicion de version', async () => {
            const updatedOrder = {
                ...mockOrderItem,
                status: 'SHIPPED',
                version: 2,
                updatedAt: '2023-01-02T00:00:00Z'
            };

            dynamoMock.on(UpdateItemCommand).resolves({
                Attributes: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'SHIPPED' },
                    total: { N: '999.99' },
                    version: { N: '2' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-02T00:00:00Z' }
                }
            });

            const result = await dynamoOrderReaderUpdater.update(mockOrderItem, 1);
            expect(result).toEqual(updatedOrder);
            expect(dynamoMock).toHaveReceivedCommandWith(UpdateItemCommand, {
                TableName: tableName,
                Key: { orderId: { S: 'order-123' } },
                ConditionExpression: 'version = :expectedVersion',
                ExpressionAttributeValues: {
                    ':expectedVersion': { N: '1' }
                }
            });
        });

        it('traduce fallo condicional', async () => {
            dynamoMock.on(UpdateItemCommand).rejects(new ConditionalCheckFailedException({
                $metadata: {},
                message: 'ConditionalCheckFailedException'
            }));

            await expect(dynamoOrderReaderUpdater.update(mockOrderItem, 1))
                .rejects.toThrow(OrderConcurrencyError);
        });
    });

    describe('OrderReader', () => {
        it('devuelve una orden existente', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            const result = await orderReader.getById('order-123');
            expect(result.orderId).toBe('order-123');
        });

        it('informa orden inexistente', async () => {
            dynamoMock.on(GetItemCommand).resolves({ Item: undefined });

            await expect(orderReader.getById('order-123'))
                .rejects.toThrow(OrderNotFoundError);
        });

        it('rechaza identificador vacio', async () => {
            await expect(orderReader.getById(''))
                .rejects.toThrow('ValidationError');
        });
    });

    describe('OrderUpdater', () => {
        const mockOrder = {
            orderId: 'order-123',
            customerId: 'customer-456',
            items: [{ productId: 'prod-789', productName: 'Laptop', quantity: 1, unitPrice: 999.99 }],
            status: 'CREATED',
            total: 999.99,
            version: 1,
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z'
        };

        it('actualiza con transicion y version validas', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            dynamoMock.on(UpdateItemCommand).resolves({
                Attributes: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'SHIPPED' },
                    total: { N: '999.99' },
                    version: { N: '2' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-02T00:00:00Z' }
                }
            });

            const result = await orderUpdater.update('order-123', { status: 'SHIPPED', expectedVersion: 1 });
            expect(result.status).toBe('SHIPPED');
        });

        it('rechaza transicion de estado invalida', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'DELIVERED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            await expect(orderUpdater.update('order-123', { status: 'CREATED', expectedVersion: 1 }))
                .rejects.toThrow('InvalidTransition');
        });

        it('propaga conflicto de version', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '2' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            await expect(orderUpdater.update('order-123', { status: 'SHIPPED', expectedVersion: 1 }))
                .rejects.toThrow(OrderConcurrencyError);
        });
    });
});
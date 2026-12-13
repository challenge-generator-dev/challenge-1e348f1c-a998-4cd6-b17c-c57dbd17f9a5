import { OrderCreator } from '../../src/orders/core/creation/order-creator';
import { DynamoOrderCreator } from '../../src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator';
import { OrderWriterPort } from '../../src/orders/application/ports/order-writer-port';
import { CreateOrderInput, Order } from '../../src/orders/domain/models/order-inputs';
import { OrderError as OrderValidationError, OrderPersistenceError } from '../../src/orders/domain/errors/order-errors';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

describe('OrderCreator', () => {
    const mockDynamoClient = {} as DynamoDBClient;
    const tableName = 'orders-table';

    describe('crea una orden valida', () => {
        it('debería crear una orden con identidad y fecha cuando la entrada es válida', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn().mockResolvedValue({
                    orderId: 'test-order-id',
                    customerId: 'test-customer',
                    items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                    status: 'PENDING',
                    total: 20,
                    version: 1,
                    createdAt: '2023-01-01T00:00:00Z',
                    updatedAt: '2023-01-01T00:00:00Z'
                }),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }]
            };

            const result = await orderCreator.create(input);

            expect(result).toBeDefined();
            expect(result.orderId).toBeDefined();
            expect(result.status).toBe('PENDING');
            expect(mockOrderWriter.createOrder).toHaveBeenCalledTimes(1);
        });
    });

    describe('rechaza invariantes invalidas', () => {
        it('debería lanzar OrderValidationError cuando no hay ítems', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn(),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: []
            };

            await expect(orderCreator.create(input)).rejects.toThrow(OrderValidationError);
            expect(mockOrderWriter.createOrder).not.toHaveBeenCalled();
        });

        it('debería lanzar OrderValidationError cuando la cantidad es no positiva', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn(),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 0, unitPrice: 10 }]
            };

            await expect(orderCreator.create(input)).rejects.toThrow(OrderValidationError);
            expect(mockOrderWriter.createOrder).not.toHaveBeenCalled();
        });
    });

    describe('no oculta un fallo de escritura', () => {
        it('debería lanzar OrderPersistenceError cuando el puerto falla', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn().mockRejectedValue(new Error('DynamoDB error')),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }]
            };

            await expect(orderCreator.create(input)).rejects.toThrow(OrderPersistenceError);
        });
    });
});

describe('DynamoOrderCreator', () => {
    const mockDynamoClient = {
        send: jest.fn()
    } as unknown as DynamoDBClient;

    describe('ejecuta una escritura condicional', () => {
        it('debería ejecutar PutItem con condición de no existencia', async () => {
            mockDynamoClient.send.mockResolvedValue({});

            const dynamoOrderCreator = new DynamoOrderCreator(mockDynamoClient, 'orders-table');
            const order: Order = {
                orderId: 'test-order-id',
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                status: 'PENDING',
                total: 20,
                version: 1,
                createdAt: '2023-01-01T00:00:00Z',
                updatedAt: '2023-01-01T00:00:00Z'
            };

            await dynamoOrderCreator.createOrder(order);

            expect(mockDynamoClient.send).toHaveBeenCalled();
            const command = mockDynamoClient.send.mock.calls[0][0];
            expect(command.input.TableName).toBe('orders-table');
            expect(command.input.ConditionExpression).toBe('attribute_not_exists(orderId)');
        });
    });

    describe('mapea colision de identificador', () => {
        it('debería lanzar OrderPersistenceError cuando hay colisión', async () => {
            mockDynamoClient.send.mockRejectedValue(new ConditionalCheckFailedException({
                $metadata: {},
                message: 'Conditional check failed'
            }));

            const dynamoOrderCreator = new DynamoOrderCreator(mockDynamoClient, 'orders-table');
            const order: Order = {
                orderId: 'test-order-id',
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                status: 'PENDING',
                total: 20,
                version: 1,
                createdAt: '2023-01-01T00:00:00Z',
                updatedAt: '2023-01-01T00:00:00Z'
            };

            await expect(dynamoOrderCreator.createOrder(order)).rejects.toThrow(OrderPersistenceError);
        });
    });

    describe('mapea indisponibilidad de DynamoDB', () => {
        it('debería lanzar OrderPersistenceError cuando hay throttling', async () => {
            mockDynamoClient.send.mockRejectedValue(new Error('ThrottlingException'));

            const dynamoOrderCreator = new DynamoOrderCreator(mockDynamoClient, 'orders-table');
            const order: Order = {
                orderId: 'test-order-id',
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                status: 'PENDING',
                total: 20,
                version: 1,
                createdAt: '2023-01-01T00:00:00Z',
                updatedAt: '2023-01-01T00:00:00Z'
            };

            await expect(dynamoOrderCreator.createOrder(order)).rejects.toThrow(OrderPersistenceError);
        });
    });
});
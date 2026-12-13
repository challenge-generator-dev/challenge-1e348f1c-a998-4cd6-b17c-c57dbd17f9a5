import { OrderDeleter } from '../../src/orders/core/deletion/order-deleter';
import { OrderDeletePort } from '../../src/orders/application/ports/order-deleter-port';
import { DeleteOrderResult } from '../../src/orders/domain/models/order';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderPersistenceError } from '../../src/orders/domain/errors/order-errors';

describe('Fase 3 - Eliminación de órdenes', () => {
    const mockOrderDeletePort: jest.Mocked<OrderDeletePort> = {
        deleteOrder: jest.fn()
    };
    const orderDeleter = new OrderDeleter(mockOrderDeletePort);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('OrderDeleter', () => {
        it('elimina una orden existente', async () => {
            mockOrderDeletePort.deleteOrder.mockResolvedValue(true);

            const result = await orderDeleter.delete('order-123');
            expect(result).toEqual({ orderId: 'order-123', deleted: true });
            expect(mockOrderDeletePort.deleteOrder).toHaveBeenCalledWith('order-123');
        });

        it('rechaza identificador vacio para eliminar', async () => {
            await expect(orderDeleter.delete(''))
                .rejects.toThrow(OrderValidationError);
            expect(mockOrderDeletePort.deleteOrder).not.toHaveBeenCalled();
        });

        it('informa eliminacion de orden inexistente', async () => {
            mockOrderDeletePort.deleteOrder.mockResolvedValue(false);

            await expect(orderDeleter.delete('order-123'))
                .rejects.toThrow(OrderNotFoundError);
        });

        it('propaga fallo de persistencia', async () => {
            mockOrderDeletePort.deleteOrder.mockRejectedValue(new Error('DynamoDB error'));

            await expect(orderDeleter.delete('order-123'))
                .rejects.toThrow(OrderPersistenceError);
        });
    });
});